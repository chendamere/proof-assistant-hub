/** Pregenerate a DFJK chart and fight timeline from an audio analysis. */

import {
  analyzeAudio,
  createDemoBeat,
  energyAt,
  localEnergy,
  type AudioAnalysis,
} from '../audio/analyze.ts'

export type LaneId = 'D' | 'F' | 'J' | 'K'
export type StrikeHeight = 'low' | 'high'
export type ThreatSide = 'left' | 'right'

export interface ChartNote {
  index: number
  time: number
  lane: LaneId
  strength: number
  energy: number
}

export interface FightEvent {
  noteIndex: number
  time: number
  lane: LaneId
  side: ThreatSide
  strike: StrikeHeight
  spawnTime: number
  approachTime: number
  strikeWindowStart: number
  strikeWindowEnd: number
}

export interface PregeneratedChart {
  songLength: number
  estimatedBpm: number
  noteCount: number
  beatOffset: number
  notes: ChartNote[]
  fight: FightEvent[]
}

export interface PregeneratedSession {
  analysis: AudioAnalysis
  chart: PregeneratedChart
}

const LANES: LaneId[] = ['D', 'F', 'J', 'K']
const SPAWN_LEAD = 1.55
const APPROACH_LEAD = 1.2
const STRIKE_WINDOW = 0.1
const MIN_GAP_SEC = 0.12

export async function pregenerateFromEncodedAudio(data: ArrayBuffer): Promise<PregeneratedSession> {
  const analysis = await analyzeAudio(data)
  return { analysis, chart: generateChart(analysis) }
}

export async function pregenerateDemoChart(): Promise<PregeneratedSession & { demoBpm: number }> {
  const demo = createDemoBeat()
  const session = await pregenerateFromEncodedAudio(demo.wav)
  return { ...session, demoBpm: demo.bpm }
}

export function generateChart(analysis: AudioAnalysis): PregeneratedChart {
  const beat = 60 / analysis.bpm
  const grid = beat / 4
  const candidates = quantizedCandidates(analysis, grid)
  const thinned = thinByEnergy(candidates, beat)
  const kept = thinned.length > 0 ? thinned : fallbackBeatNotes(analysis, beat)
  const notes = assignLanes(kept)
  const fight = notes.map((note) => fightEventFor(note))

  return {
    songLength: analysis.duration,
    estimatedBpm: analysis.bpm,
    noteCount: notes.length,
    beatOffset: analysis.beatOffset,
    notes,
    fight,
  }
}

interface Candidate {
  time: number
  strength: number
  low: number
  mid: number
  high: number
  energy: number
}

function quantizedCandidates(analysis: AudioAnalysis, grid: number): Candidate[] {
  const slots = new Map<number, Candidate>()
  for (const onset of analysis.onsets) {
    const snapped = snapToGrid(onset.time, analysis.beatOffset, grid)
    const time = snapped < 0 && onset.time < grid ? 0 : snapped
    if (time < 0 || time > analysis.duration - 0.04) continue
    const key = Math.round(time / grid)
    const energy = localEnergy(analysis, time, Math.max(0.28, (60 / analysis.bpm) * 0.75))
    const existing = slots.get(key)
    if (!existing || onset.strength > existing.strength) {
      slots.set(key, {
        time,
        strength: onset.strength,
        low: onset.low,
        mid: onset.mid,
        high: onset.high,
        energy,
      })
    }
  }

  fillDenseBeats(analysis, slots, grid)
  return [...slots.values()].sort((a, b) => a.time - b.time)
}

function fillDenseBeats(analysis: AudioAnalysis, slots: Map<number, Candidate>, grid: number): void {
  const beat = grid * 4
  if (analysis.energy.length === 0) return
  const rmsValues = analysis.energy.map((frame) => frame.rms).sort((a, b) => a - b)
  const highRms = rmsValues[Math.floor(rmsValues.length * 0.72)] ?? 0
  const startBeat = Math.ceil((0.05 - analysis.beatOffset) / beat)
  const endTime = analysis.duration - 0.08

  for (let n = startBeat; ; n++) {
    const time = analysis.beatOffset + n * beat
    if (time > endTime) break
    const energy = localEnergy(analysis, time, beat * 0.6)
    if (energy < highRms) continue
    const nearby = [...slots.values()].some((candidate) => Math.abs(candidate.time - time) <= beat * 0.35)
    if (nearby) continue
    const bands = energyAt(analysis, time)
    const key = Math.round(time / grid)
    slots.set(key, {
      time: snapToGrid(time, analysis.beatOffset, grid),
      strength: energy,
      low: bands.low,
      mid: bands.mid,
      high: bands.high,
      energy,
    })
  }
}

function thinByEnergy(candidates: Candidate[], beat: number): Candidate[] {
  if (candidates.length === 0) return []

  const energies = candidates.map((candidate) => candidate.energy).sort((a, b) => a - b)
  const medianEnergy = energies[Math.floor(energies.length * 0.5)] ?? 0
  const highEnergy = Math.max(medianEnergy * 1.18, energies[Math.floor(energies.length * 0.78)] ?? medianEnergy)
  const minGap = Math.max(MIN_GAP_SEC, beat * 0.24)
  const kept: Candidate[] = []

  for (const candidate of candidates) {
    if (candidate.energy < medianEnergy * 0.18 && candidate.strength <= medianEnergy) {
      continue
    }
    const requiredGap =
      candidate.energy >= highEnergy ? minGap : candidate.energy < medianEnergy * 0.62 ? beat : beat * 0.5
    const previous = kept[kept.length - 1]
    if (previous && candidate.time - previous.time < requiredGap - 1e-4) {
      if (candidate.strength > previous.strength * 1.25 && candidate.time - previous.time >= minGap) {
        kept[kept.length - 1] = candidate
      }
      continue
    }
    kept.push(candidate)
  }

  return kept
}

function fallbackBeatNotes(analysis: AudioAnalysis, beat: number): Candidate[] {
  const notes: Candidate[] = []
  for (let time = analysis.beatOffset; time < analysis.duration - 0.08; time += beat) {
    if (time < 0.05) continue
    const bands = energyAt(analysis, time)
    const energy = localEnergy(analysis, time, beat * 0.5)
    if (energy <= 0 && analysis.energy.length > 0) continue
    notes.push({
      time,
      strength: energy,
      low: bands.low,
      mid: bands.mid,
      high: bands.high,
      energy,
    })
  }
  return notes
}

function assignLanes(candidates: Candidate[]): ChartNote[] {
  const notes: ChartNote[] = []
  const recent: LaneId[] = []

  for (let i = 0; i < candidates.length; i++) {
    const candidate = candidates[i]
    const lane = pickLane(candidate.low, candidate.mid, candidate.high, recent)
    recent.push(lane)
    if (recent.length > 4) recent.shift()
    notes.push({
      index: i,
      time: candidate.time,
      lane,
      strength: candidate.strength,
      energy: candidate.energy,
    })
  }
  return notes
}

function pickLane(low: number, mid: number, high: number, recent: LaneId[]): LaneId {
  const total = Math.max(1e-9, low + mid + high)
  const lowN = low / total
  const midN = mid / total
  const highN = high / total
  const scores: Record<LaneId, number> = {
    D: lowN * 1.35 + midN * 0.2,
    F: midN * 1.45 + lowN * 0.15,
    J: midN * 0.95 + highN * 0.55,
    K: highN * 1.4 + midN * 0.1,
  }

  const last = recent[recent.length - 1]
  const prev = recent[recent.length - 2]
  if (last) scores[last] *= 0.4
  if (last && prev && last === prev) scores[last] *= 0.15

  const used = new Set(recent)
  for (const lane of LANES) {
    if (!used.has(lane)) scores[lane] *= 1.7
  }
  if (recent.length >= 3 && !recent.includes('F')) scores.F *= 1.25
  if (recent.length >= 3 && !recent.includes('J')) scores.J *= 1.25

  const lastSide = last ? sideFor(last) : null
  let sameSide = 0
  for (let i = recent.length - 1; i >= 0; i--) {
    if (sideFor(recent[i]) !== lastSide) break
    sameSide += 1
  }
  if (lastSide && sameSide >= 2) {
    for (const lane of LANES) {
      if (sideFor(lane) === lastSide) scores[lane] *= 0.4
    }
  }

  let best: LaneId = 'D'
  let bestScore = -Infinity
  for (const lane of LANES) {
    if (scores[lane] > bestScore) {
      bestScore = scores[lane]
      best = lane
    }
  }
  return best
}

function fightEventFor(note: ChartNote): FightEvent {
  return {
    noteIndex: note.index,
    time: note.time,
    lane: note.lane,
    side: sideFor(note.lane),
    strike: strikeFor(note.lane),
    spawnTime: Math.max(0, note.time - SPAWN_LEAD),
    approachTime: Math.max(0, note.time - APPROACH_LEAD),
    strikeWindowStart: Math.max(0, note.time - STRIKE_WINDOW),
    strikeWindowEnd: note.time + STRIKE_WINDOW,
  }
}

export function sideFor(lane: LaneId): ThreatSide {
  return lane === 'D' || lane === 'F' ? 'left' : 'right'
}

export function strikeFor(lane: LaneId): StrikeHeight {
  return lane === 'D' || lane === 'K' ? 'low' : 'high'
}

function snapToGrid(time: number, offset: number, grid: number): number {
  return Math.round((time - offset) / grid) * grid + offset
}

export function summarizeSession(session: PregeneratedSession): {
  songLength: number
  estimatedBpm: number
  noteCount: number
} {
  return {
    songLength: session.chart.songLength,
    estimatedBpm: session.chart.estimatedBpm,
    noteCount: session.chart.noteCount,
  }
}

export type { AudioAnalysis }
