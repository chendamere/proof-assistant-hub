/** Decode, onset detection, tempo, and energy for HALLWAY chart generation. */

export interface Onset {
  time: number
  strength: number
  low: number
  mid: number
  high: number
}

export interface EnergyFrame {
  time: number
  rms: number
  low: number
  mid: number
  high: number
}

export interface AudioAnalysis {
  sampleRate: number
  duration: number
  bpm: number
  beatOffset: number
  onsets: Onset[]
  energy: EnergyFrame[]
}

export interface DecodedMono {
  samples: Float32Array
  sampleRate: number
  duration: number
}

export interface DemoBeat {
  samples: Float32Array
  sampleRate: number
  wav: ArrayBuffer
  bpm: number
  duration: number
}

const FFT_SIZE = 2048
const HOP_SIZE = 512
const DEFAULT_BPM = 120
const MIN_BPM = 70
const MAX_BPM = 180
const ONSET_WAIT_SEC = 0.075
const DECODE_TIMEOUT_MS = 15000

function withTimeout<T>(promise: Promise<T>, ms: number, message: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error(message))
    }, ms)
    promise.then(
      (value) => {
        clearTimeout(timer)
        resolve(value)
      },
      (error: unknown) => {
        clearTimeout(timer)
        reject(error)
      },
    )
  })
}

function decodeAudioData(context: BaseAudioContext, data: ArrayBuffer): Promise<AudioBuffer> {
  const copy = data.slice(0)
  return new Promise<AudioBuffer>((resolve, reject) => {
    let settled = false
    const succeed = (buffer: AudioBuffer) => {
      if (settled) return
      settled = true
      resolve(buffer)
    }
    const fail = (error: unknown) => {
      if (settled) return
      settled = true
      reject(error instanceof Error ? error : new Error('Unable to decode audio data'))
    }
    try {
      const maybePromise = context.decodeAudioData(copy, succeed, fail)
      if (maybePromise && typeof maybePromise.then === 'function') {
        maybePromise.then(succeed, fail)
      }
    } catch (error) {
      fail(error)
    }
  })
}

export function mixToMono(buffer: AudioBuffer): Float32Array {
  const { length, numberOfChannels } = buffer
  const mono = new Float32Array(length)
  if (numberOfChannels === 1) {
    mono.set(buffer.getChannelData(0))
    return mono
  }
  const scale = 1 / numberOfChannels
  for (let ch = 0; ch < numberOfChannels; ch++) {
    const data = buffer.getChannelData(ch)
    for (let i = 0; i < length; i++) {
      mono[i] += data[i] * scale
    }
  }
  return mono
}

export async function decodeToMono(data: ArrayBuffer): Promise<DecodedMono> {
  if (data.byteLength < 16) {
    throw new Error('That audio file is empty')
  }
  // Decode offline so analysis never waits on AudioContext.resume().
  // A live context can stay suspended, and resume() may never settle, which
  // left the analyzing screen up with no error.
  const context = new OfflineAudioContext(1, 1, 44100)
  const buffer = await withTimeout(
    decodeAudioData(context, data),
    DECODE_TIMEOUT_MS,
    'Audio decoding timed out',
  )
  if (!buffer || buffer.length === 0 || buffer.sampleRate <= 0) {
    throw new Error('Unable to decode audio data')
  }
  return {
    samples: mixToMono(buffer),
    sampleRate: buffer.sampleRate,
    duration: buffer.duration,
  }
}

export async function analyzeAudio(data: ArrayBuffer): Promise<AudioAnalysis> {
  const decoded = await decodeToMono(data)
  return analyzeMono(decoded.samples, decoded.sampleRate)
}

export function analyzeMono(samples: Float32Array, sampleRate: number): AudioAnalysis {
  const duration = samples.length / sampleRate
  if (samples.length < FFT_SIZE) {
    return {
      sampleRate,
      duration,
      bpm: DEFAULT_BPM,
      beatOffset: 0,
      onsets: [],
      energy: [],
    }
  }

  const hopSec = HOP_SIZE / sampleRate
  const window = hann(FFT_SIZE)
  const re = new Float32Array(FFT_SIZE)
  const im = new Float32Array(FFT_SIZE)
  const prevMag = new Float32Array(FFT_SIZE / 2)
  const mag = new Float32Array(FFT_SIZE / 2)
  const prevLinearMag = new Float32Array(FFT_SIZE / 2)
  const linearMag = new Float32Array(FFT_SIZE / 2)
  const flux: number[] = []
  const frames: EnergyFrame[] = []
  const bandFlux: Array<{ low: number; mid: number; high: number }> = []

  const frameCount = 1 + Math.floor((samples.length - FFT_SIZE) / HOP_SIZE)
  for (let frame = 0; frame < frameCount; frame++) {
    const start = frame * HOP_SIZE
    re.fill(0)
    im.fill(0)
    for (let i = 0; i < FFT_SIZE; i++) {
      re[i] = (samples[start + i] ?? 0) * window[i]
    }
    fft(re, im)
    for (let k = 0; k < mag.length; k++) {
      linearMag[k] = Math.hypot(re[k], im[k])
      mag[k] = Math.log1p(linearMag[k])
    }

    const detect = bandFluxFrom(mag, prevMag, sampleRate, frame === 0)
    const linear = bandFluxFrom(linearMag, prevLinearMag, sampleRate, frame === 0)
    bandFlux.push(linear)
    flux.push(detect.low + detect.mid + detect.high)
    prevMag.set(mag)
    prevLinearMag.set(linearMag)

    const energyBands = bandEnergies(linearMag, sampleRate)
    frames.push({
      time: start / sampleRate,
      rms: rmsAt(samples, start, HOP_SIZE),
      low: energyBands.low,
      mid: energyBands.mid,
      high: energyBands.high,
    })
  }

  const onsets = pickOnsets(flux, bandFlux, hopSec)
  const guessedBpm = estimateBpm(onsets, flux, hopSec)
  const grid = refineGrid(onsets, guessedBpm)

  return {
    sampleRate,
    duration,
    bpm: grid.bpm,
    beatOffset: grid.beatOffset,
    onsets,
    energy: frames,
  }
}

export function energyAt(analysis: AudioAnalysis, time: number): EnergyFrame {
  const frames = analysis.energy
  if (frames.length === 0) {
    return { time, rms: 0, low: 0, mid: 0, high: 0 }
  }
  const hop = analysis.sampleRate > 0 && frames.length > 1
    ? frames[1].time - frames[0].time
    : 0.01
  const index = clamp(Math.round((time - frames[0].time) / Math.max(hop, 1e-6)), 0, frames.length - 1)
  return frames[index]
}

export function localEnergy(analysis: AudioAnalysis, time: number, radiusSec: number): number {
  const frames = analysis.energy
  if (frames.length === 0) return 0
  let sum = 0
  let count = 0
  for (const frame of frames) {
    if (Math.abs(frame.time - time) <= radiusSec) {
      sum += frame.rms
      count += 1
    }
  }
  return count === 0 ? 0 : sum / count
}

export function createDemoBeat(): DemoBeat {
  const sampleRate = 44100
  const bpm = 120
  const beats = 16
  const duration = (beats * 60) / bpm
  const samples = new Float32Array(Math.round(duration * sampleRate))
  const beatSec = 60 / bpm

  for (let beat = 0; beat < beats; beat++) {
    const t = beat * beatSec
    const isDownbeat = beat % 4 === 0
    const isBackbeat = beat % 2 === 1
    addKick(samples, sampleRate, t, isDownbeat ? 0.95 : 0.72)
    if (isBackbeat) {
      addSnare(samples, sampleRate, t, 0.95)
    }
    addHat(samples, sampleRate, t, 0.22)
    addHat(samples, sampleRate, t + beatSec / 2, 0.16)
    if (beat >= 8 && beat < 12) {
      addHat(samples, sampleRate, t + beatSec / 4, 0.2)
      addHat(samples, sampleRate, t + (3 * beatSec) / 4, 0.2)
    }
  }

  normalize(samples, 0.89)
  return {
    samples,
    sampleRate,
    wav: encodeWav(samples, sampleRate),
    bpm,
    duration,
  }
}

export function encodeWav(samples: Float32Array, sampleRate: number): ArrayBuffer {
  const dataBytes = samples.length * 2
  const buffer = new ArrayBuffer(44 + dataBytes)
  const view = new DataView(buffer)
  writeAscii(view, 0, 'RIFF')
  view.setUint32(4, 36 + dataBytes, true)
  writeAscii(view, 8, 'WAVE')
  writeAscii(view, 12, 'fmt ')
  view.setUint32(16, 16, true)
  view.setUint16(20, 1, true)
  view.setUint16(22, 1, true)
  view.setUint32(24, sampleRate, true)
  view.setUint32(28, sampleRate * 2, true)
  view.setUint16(32, 2, true)
  view.setUint16(34, 16, true)
  writeAscii(view, 36, 'data')
  view.setUint32(40, dataBytes, true)
  let offset = 44
  for (let i = 0; i < samples.length; i++) {
    const clipped = clamp(samples[i], -1, 1)
    view.setInt16(offset, clipped < 0 ? clipped * 0x8000 : clipped * 0x7fff, true)
    offset += 2
  }
  return buffer
}

function pickOnsets(
  flux: number[],
  bandFlux: Array<{ low: number; mid: number; high: number }>,
  hopSec: number,
): Onset[] {
  if (flux.length === 0) return []
  const smoothed = movingAverage(flux, 2)
  const globalMedian = median(smoothed)
  const window = Math.max(8, Math.round(0.3 / hopSec))
  const waitFrames = Math.max(1, Math.round(ONSET_WAIT_SEC / hopSec))
  const onsets: Onset[] = []
  let lastPeak = -waitFrames
  let lastStrength = 0
  let armed = true

  for (let i = 0; i < smoothed.length; i++) {
    const value = smoothed[i]
    if (!armed) {
      if (value <= lastStrength * 0.55) armed = true
      else continue
    }
    const prev = i > 0 ? smoothed[i - 1] : -Infinity
    const next = i < smoothed.length - 1 ? smoothed[i + 1] : -Infinity
    if (value < prev || value < next) continue

    const local = smoothed.slice(Math.max(0, i - window), Math.min(smoothed.length, i + window + 1))
    const threshold = Math.max(median(local) * 1.42, globalMedian * 1.08)
    if (value < threshold) continue
    if (i - lastPeak < waitFrames) {
      const previous = onsets[onsets.length - 1]
      if (previous && value > previous.strength) {
        onsets.pop()
      } else {
        continue
      }
    }

    const refined = parabolicPeak(smoothed, i)
    const bands = bandFlux[i] ?? bandFlux[bandFlux.length - 1]
    onsets.push({
      time: Math.max(0, refined * hopSec),
      strength: value,
      low: bands.low,
      mid: bands.mid,
      high: bands.high,
    })
    lastPeak = i
    lastStrength = value
    armed = false
  }
  return onsets
}

function estimateBpm(onsets: Onset[], flux: number[], hopSec: number): number {
  const autocorrBpm = bpmFromAutocorr(flux, hopSec)
  const ioiBpm = bpmFromIntervals(onsets)
  let bpm = autocorrBpm ?? ioiBpm ?? DEFAULT_BPM
  if (autocorrBpm && ioiBpm) {
    const ratio = autocorrBpm / ioiBpm
    if (Math.abs(ratio - 1) < 0.08) {
      bpm = (autocorrBpm + ioiBpm) / 2
    } else if (Math.abs(ratio - 2) < 0.12 || Math.abs(ratio - 0.5) < 0.06) {
      bpm = autocorrBpm >= 80 && autocorrBpm <= 160 ? autocorrBpm : ioiBpm
    }
  }
  return foldBpm(bpm)
}

function bpmFromAutocorr(flux: number[], hopSec: number): number | null {
  if (flux.length < 32) return null
  const minLag = Math.max(2, Math.round(60 / MAX_BPM / hopSec))
  const maxLag = Math.min(flux.length - 2, Math.round(60 / MIN_BPM / hopSec))
  if (maxLag <= minLag) return null

  const scores = new Array<number>(maxLag + 1).fill(0)
  let bestLag = minLag
  let bestScore = -Infinity
  for (let lag = minLag; lag <= maxLag; lag++) {
    let score = 0
    for (let i = 0; i < flux.length - lag; i++) {
      score += flux[i] * flux[i + lag]
    }
    if (lag * 2 <= maxLag) {
      for (let i = 0; i < flux.length - lag * 2; i++) {
        score += 0.5 * flux[i] * flux[i + lag * 2]
      }
    }
    scores[lag] = score
    if (score > bestScore) {
      bestScore = score
      bestLag = lag
    }
  }
  if (bestScore <= 0) return null
  const refinedLag = parabolicPeak(scores, bestLag)
  return 60 / (Math.max(1, refinedLag) * hopSec)
}

function bpmFromIntervals(onsets: Onset[]): number | null {
  if (onsets.length < 4) return null
  const bins = new Map<number, number>()
  for (let i = 1; i < onsets.length; i++) {
    const ioi = onsets[i].time - onsets[i - 1].time
    if (ioi < 0.2 || ioi > 1.2) continue
    const bpm = foldBpm(60 / ioi)
    const key = Math.round(bpm)
    bins.set(key, (bins.get(key) ?? 0) + onsets[i].strength)
  }
  let bestKey = 0
  let bestWeight = 0
  for (const [key, weight] of bins) {
    if (weight > bestWeight) {
      bestWeight = weight
      bestKey = key
    }
  }
  return bestKey > 0 ? bestKey : null
}

function refineGrid(onsets: Onset[], bpmGuess: number): { bpm: number; beatOffset: number } {
  if (onsets.length === 0) return { bpm: foldBpm(bpmGuess), beatOffset: 0 }

  let bestBpm = foldBpm(bpmGuess)
  let bestOffset = 0
  let bestScore = -Infinity
  const start = Math.max(MIN_BPM, bestBpm - 3)
  const end = Math.min(MAX_BPM, bestBpm + 3)

  for (let bpm = start; bpm <= end + 1e-6; bpm += 0.1) {
    const period = 60 / bpm
    const eighth = period / 2
    for (let step = 0; step < 40; step++) {
      const offset = (step / 40) * period
      let score = 0
      for (const onset of onsets) {
        const beatPhase = positiveMod(onset.time - offset, period)
        const beatDist = Math.min(beatPhase, period - beatPhase)
        const eighthPhase = positiveMod(onset.time - offset, eighth)
        const eighthDist = Math.min(eighthPhase, eighth - eighthPhase)
        const beatScore = Math.max(0, 1 - beatDist / (period * 0.16))
        const eighthScore = Math.max(0, 1 - eighthDist / (eighth * 0.22))
        score += onset.strength * (beatScore + 0.35 * eighthScore)
      }
      if (score > bestScore) {
        bestScore = score
        bestBpm = bpm
        bestOffset = offset
      }
    }
  }

  const period = 60 / bestBpm
  let beatOffset = bestOffset
  if (beatOffset > period * 0.5) beatOffset -= period
  return { bpm: Math.round(bestBpm * 10) / 10, beatOffset }
}

function foldBpm(bpm: number): number {
  let folded = bpm
  if (!Number.isFinite(folded) || folded <= 0) return DEFAULT_BPM
  while (folded < 80) folded *= 2
  while (folded > 180) folded /= 2
  return Math.round(folded * 10) / 10
}

function bandFluxFrom(
  mag: Float32Array,
  prevMag: Float32Array,
  sampleRate: number,
  fromSilence: boolean,
): { low: number; mid: number; high: number } {
  const binHz = sampleRate / FFT_SIZE
  let low = 0
  let mid = 0
  let high = 0
  for (let k = 1; k < mag.length; k++) {
    const delta = fromSilence ? mag[k] : mag[k] - prevMag[k]
    if (delta <= 0) continue
    const hz = k * binHz
    if (hz < 180) low += delta
    else if (hz < 2000) mid += delta
    else if (hz < 10000) high += delta
  }
  return { low, mid, high }
}

function bandEnergies(mag: Float32Array, sampleRate: number): { low: number; mid: number; high: number } {
  const binHz = sampleRate / FFT_SIZE
  let low = 0
  let mid = 0
  let high = 0
  for (let k = 1; k < mag.length; k++) {
    const hz = k * binHz
    const power = mag[k] * mag[k]
    if (hz < 180) low += power
    else if (hz < 2000) mid += power
    else if (hz < 10000) high += power
  }
  return { low, mid, high }
}

function rmsAt(samples: Float32Array, start: number, length: number): number {
  let sum = 0
  const end = Math.min(samples.length, start + length)
  const count = Math.max(1, end - start)
  for (let i = start; i < end; i++) {
    sum += samples[i] * samples[i]
  }
  return Math.sqrt(sum / count)
}

function hann(size: number): Float32Array {
  const window = new Float32Array(size)
  for (let i = 0; i < size; i++) {
    window[i] = 0.5 * (1 - Math.cos((2 * Math.PI * i) / (size - 1)))
  }
  return window
}

function fft(re: Float32Array, im: Float32Array): void {
  const n = re.length
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1
    for (; j & bit; bit >>= 1) {
      j ^= bit
    }
    j ^= bit
    if (i < j) {
      const tmpRe = re[i]
      re[i] = re[j]
      re[j] = tmpRe
      const tmpIm = im[i]
      im[i] = im[j]
      im[j] = tmpIm
    }
  }

  for (let len = 2; len <= n; len <<= 1) {
    const half = len >> 1
    const angle = (-2 * Math.PI) / len
    const wLenRe = Math.cos(angle)
    const wLenIm = Math.sin(angle)
    for (let i = 0; i < n; i += len) {
      let wRe = 1
      let wIm = 0
      for (let j = 0; j < half; j++) {
        const even = i + j
        const odd = even + half
        const tRe = wRe * re[odd] - wIm * im[odd]
        const tIm = wRe * im[odd] + wIm * re[odd]
        re[odd] = re[even] - tRe
        im[odd] = im[even] - tIm
        re[even] += tRe
        im[even] += tIm
        const nextRe = wRe * wLenRe - wIm * wLenIm
        wIm = wRe * wLenIm + wIm * wLenRe
        wRe = nextRe
      }
    }
  }
}

function movingAverage(values: number[], radius: number): number[] {
  const out = new Array<number>(values.length)
  for (let i = 0; i < values.length; i++) {
    let sum = 0
    let count = 0
    for (let j = i - radius; j <= i + radius; j++) {
      if (j >= 0 && j < values.length) {
        sum += values[j]
        count += 1
      }
    }
    out[i] = sum / count
  }
  return out
}

function median(values: number[]): number {
  if (values.length === 0) return 0
  const sorted = values.slice().sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid]
}

function parabolicPeak(values: number[], index: number): number {
  const a = values[index - 1] ?? values[index]
  const b = values[index]
  const c = values[index + 1] ?? values[index]
  const denom = a - 2 * b + c
  if (Math.abs(denom) < 1e-12) return index
  const delta = 0.5 * (a - c) / denom
  return index + clamp(delta, -0.5, 0.5)
}

function addKick(samples: Float32Array, sampleRate: number, time: number, gain: number): void {
  const start = Math.round(time * sampleRate)
  const length = Math.round(0.18 * sampleRate)
  for (let i = 0; i < length; i++) {
    const index = start + i
    if (index < 0 || index >= samples.length) continue
    const t = i / sampleRate
    const env = Math.exp(-t * 18)
    const freq = 52 + 70 * Math.exp(-t * 28)
    samples[index] += Math.sin(2 * Math.PI * freq * t) * env * gain
  }
}

function addSnare(samples: Float32Array, sampleRate: number, time: number, gain: number): void {
  const start = Math.round(time * sampleRate)
  const length = Math.round(0.12 * sampleRate)
  let seed = 0x9e3779b9 ^ start
  for (let i = 0; i < length; i++) {
    const index = start + i
    if (index < 0 || index >= samples.length) continue
    seed = (seed * 1664525 + 1013904223) >>> 0
    const noise = (seed / 0xffffffff) * 2 - 1
    const t = i / sampleRate
    const env = Math.exp(-t * 22)
    const tone = Math.sin(2 * Math.PI * 220 * t) * 0.55 + Math.sin(2 * Math.PI * 380 * t) * 0.35
    samples[index] += (noise * 0.85 + tone) * env * gain
  }
}

function addHat(samples: Float32Array, sampleRate: number, time: number, gain: number): void {
  const start = Math.round(time * sampleRate)
  const length = Math.round(0.04 * sampleRate)
  let seed = 0x85ebca6b ^ start
  let prev = 0
  for (let i = 0; i < length; i++) {
    const index = start + i
    if (index < 0 || index >= samples.length) continue
    seed = (seed * 1664525 + 1013904223) >>> 0
    const noise = (seed / 0xffffffff) * 2 - 1
    const hp = noise - prev
    prev = noise
    const t = i / sampleRate
    samples[index] += hp * Math.exp(-t * 55) * gain
  }
}

function normalize(samples: Float32Array, peak: number): void {
  let max = 0
  for (const sample of samples) {
    max = Math.max(max, Math.abs(sample))
  }
  if (max < 1e-8) return
  const scale = peak / max
  for (let i = 0; i < samples.length; i++) {
    samples[i] *= scale
  }
}

function writeAscii(view: DataView, offset: number, text: string): void {
  for (let i = 0; i < text.length; i++) {
    view.setUint8(offset + i, text.charCodeAt(i))
  }
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

function positiveMod(value: number, modulus: number): number {
  return ((value % modulus) + modulus) % modulus
}
