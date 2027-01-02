/** DFJK session: timing windows, health, combo, KO, and song-end victory. */

import type { ChartNote, LaneId, PregeneratedChart } from '../chart/generate.ts'

export type SessionOutcome = 'playing' | 'ko' | 'won'
export type JudgmentKind = 'hit' | 'miss' | 'wrong'

export interface KeyMap {
  D: string
  F: string
  J: string
  K: string
}

export interface GameplayConfig {
  maxHp: number
  missDamage: number
  wrongDamage: number
  timingWindow: number
  keys: KeyMap
}

export interface LiveNote extends ChartNote {
  windowStart: number
  windowEnd: number
  judged: boolean
  hit: boolean
}

export interface SessionSnapshot {
  outcome: SessionOutcome
  time: number
  songLength: number
  progress: number
  hp: number
  maxHp: number
  combo: number
  maxCombo: number
  hits: number
  misses: number
  wrongs: number
  pending: number
  lastJudgment: JudgmentKind | null
  lastLane: LaneId | null
}

export const DEFAULT_KEYS: KeyMap = {
  D: 'd',
  F: 'f',
  J: 'j',
  K: 'k',
}

export const DEFAULT_GAMEPLAY: GameplayConfig = {
  maxHp: 100,
  missDamage: 18,
  wrongDamage: 18,
  timingWindow: 0.1,
  keys: { ...DEFAULT_KEYS },
}

export interface PlaySession {
  readonly chart: PregeneratedChart
  readonly config: GameplayConfig
  notes: LiveNote[]
  time: number
  hp: number
  combo: number
  maxCombo: number
  hits: number
  misses: number
  wrongs: number
  outcome: SessionOutcome
  lastJudgment: JudgmentKind | null
  lastLane: LaneId | null
}

const LANES: LaneId[] = ['D', 'F', 'J', 'K']

export function createSession(
  chart: PregeneratedChart,
  config: Partial<GameplayConfig> = {},
): PlaySession {
  const resolved = resolveConfig(config)
  return {
    chart,
    config: resolved,
    notes: liveNotesFromChart(chart, resolved.timingWindow),
    time: 0,
    hp: resolved.maxHp,
    combo: 0,
    maxCombo: 0,
    hits: 0,
    misses: 0,
    wrongs: 0,
    outcome: 'playing',
    lastJudgment: null,
    lastLane: null,
  }
}

export function resetSession(session: PlaySession): void {
  session.notes = liveNotesFromChart(session.chart, session.config.timingWindow)
  session.time = 0
  session.hp = session.config.maxHp
  session.combo = 0
  session.maxCombo = 0
  session.hits = 0
  session.misses = 0
  session.wrongs = 0
  session.outcome = 'playing'
  session.lastJudgment = null
  session.lastLane = null
}

export function tickSession(session: PlaySession, time: number): void {
  if (session.outcome !== 'playing') {
    session.time = Math.max(session.time, time)
    return
  }

  const nextTime = Math.max(session.time, time)
  session.time = nextTime
  expireNotes(session, nextTime)

  if (session.outcome !== 'playing') return

  if (nextTime >= session.chart.songLength) {
    finishSong(session)
  }
}

export function pressLane(session: PlaySession, lane: LaneId, time: number): JudgmentKind | null {
  if (session.outcome !== 'playing') return null

  tickSession(session, time)
  if (session.outcome !== 'playing') return null

  const matching = closestPending(session, time, lane)
  if (matching) {
    judgeHit(session, matching, lane)
    return 'hit'
  }

  const other = closestPending(session, time, null)
  if (other) {
    judgeMiss(session, other, 'wrong', lane)
    return 'wrong'
  }

  applyDamage(session, session.config.wrongDamage, 'wrong', lane)
  return 'wrong'
}

export function pressKey(session: PlaySession, key: string, time: number): JudgmentKind | null {
  const lane = laneForKey(session.config.keys, key)
  if (!lane) return null
  return pressLane(session, lane, time)
}

export function laneForKey(keys: KeyMap, key: string): LaneId | null {
  const normalized = normalizeKey(key)
  if (!normalized) return null
  for (const lane of LANES) {
    if (normalizeKey(keys[lane]) === normalized) return lane
  }
  return null
}

export function snapshot(session: PlaySession): SessionSnapshot {
  const songLength = Math.max(session.chart.songLength, 1e-6)
  const pending = session.notes.reduce((count, note) => count + (note.judged ? 0 : 1), 0)
  return {
    outcome: session.outcome,
    time: session.time,
    songLength: session.chart.songLength,
    progress: clamp(session.time / songLength, 0, 1),
    hp: session.hp,
    maxHp: session.config.maxHp,
    combo: session.combo,
    maxCombo: session.maxCombo,
    hits: session.hits,
    misses: session.misses,
    wrongs: session.wrongs,
    pending,
    lastJudgment: session.lastJudgment,
    lastLane: session.lastLane,
  }
}

export function nextPendingNote(session: PlaySession): LiveNote | null {
  for (const note of session.notes) {
    if (!note.judged) return note
  }
  return null
}

function resolveConfig(partial: Partial<GameplayConfig>): GameplayConfig {
  return {
    maxHp: partial.maxHp ?? DEFAULT_GAMEPLAY.maxHp,
    missDamage: partial.missDamage ?? DEFAULT_GAMEPLAY.missDamage,
    wrongDamage: partial.wrongDamage ?? DEFAULT_GAMEPLAY.wrongDamage,
    timingWindow: partial.timingWindow ?? DEFAULT_GAMEPLAY.timingWindow,
    keys: { ...DEFAULT_KEYS, ...partial.keys },
  }
}

function liveNotesFromChart(chart: PregeneratedChart, fallbackWindow: number): LiveNote[] {
  return chart.notes.map((note, index) => {
    const fight = chart.fight[index]
    const windowStart = fight?.strikeWindowStart ?? Math.max(0, note.time - fallbackWindow)
    const windowEnd = fight?.strikeWindowEnd ?? note.time + fallbackWindow
    return {
      ...note,
      windowStart,
      windowEnd,
      judged: false,
      hit: false,
    }
  })
}

function expireNotes(session: PlaySession, time: number): void {
  for (const note of session.notes) {
    if (session.outcome !== 'playing') return
    if (note.judged) continue
    if (time > note.windowEnd + 1e-6) {
      judgeMiss(session, note, 'miss', note.lane)
    }
  }
}

function finishSong(session: PlaySession): void {
  for (const note of session.notes) {
    if (session.outcome !== 'playing') return
    if (!note.judged) {
      judgeMiss(session, note, 'miss', note.lane)
    }
  }
  if (session.outcome === 'playing' && session.hp > 0) {
    session.outcome = 'won'
  }
}

function closestPending(session: PlaySession, time: number, lane: LaneId | null): LiveNote | null {
  let best: LiveNote | null = null
  let bestDelta = Infinity
  for (const note of session.notes) {
    if (note.judged) continue
    if (lane && note.lane !== lane) continue
    if (time + 1e-6 < note.windowStart || time - 1e-6 > note.windowEnd) continue
    const delta = Math.abs(time - note.time)
    if (delta < bestDelta) {
      best = note
      bestDelta = delta
    }
  }
  return best
}

function judgeHit(session: PlaySession, note: LiveNote, lane: LaneId): void {
  note.judged = true
  note.hit = true
  session.hits += 1
  session.combo += 1
  session.maxCombo = Math.max(session.maxCombo, session.combo)
  session.lastJudgment = 'hit'
  session.lastLane = lane
}

function judgeMiss(
  session: PlaySession,
  note: LiveNote,
  kind: 'miss' | 'wrong',
  lane: LaneId,
): void {
  note.judged = true
  note.hit = false
  applyDamage(session, kind === 'wrong' ? session.config.wrongDamage : session.config.missDamage, kind, lane)
}

function applyDamage(
  session: PlaySession,
  amount: number,
  kind: JudgmentKind,
  lane: LaneId,
): void {
  session.combo = 0
  session.hp = Math.max(0, session.hp - amount)
  if (kind === 'wrong') session.wrongs += 1
  else if (kind === 'miss') session.misses += 1
  session.lastJudgment = kind
  session.lastLane = lane
  if (session.hp <= 0) {
    session.outcome = 'ko'
  }
}

function normalizeKey(key: string): string {
  return key.trim().toLowerCase()
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}
