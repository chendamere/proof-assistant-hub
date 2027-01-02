/** Web Audio clock for a decoded song buffer. */

export interface SongPlayback {
  duration: number
  now: () => number
  stop: () => void
}

let sharedContext: AudioContext | null = null
let currentSource: AudioBufferSourceNode | null = null
let gainNode: GainNode | null = null
let currentVolume = 0.85
const RESUME_TIMEOUT_MS = 4000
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

function getAudioContext(): AudioContext {
  if (!sharedContext || sharedContext.state === 'closed') {
    sharedContext = new AudioContext()
  }
  return sharedContext
}

export function setSongVolume(volume: number): void {
  currentVolume = clampVolume(volume)
  if (gainNode) {
    gainNode.gain.value = currentVolume
  }
}

export async function playEncodedSong(data: ArrayBuffer, volume = currentVolume): Promise<SongPlayback> {
  const context = getAudioContext()
  if (context.state === 'suspended') {
    try {
      await withTimeout(context.resume(), RESUME_TIMEOUT_MS, 'Audio output did not start')
    } catch (error) {
      const resumed = context.state as AudioContextState
      if (resumed !== 'running') {
        throw error instanceof Error ? error : new Error('Audio output did not start')
      }
    }
  }

  stopCurrentSource()
  setSongVolume(volume)
  const buffer = await withTimeout(
    context.decodeAudioData(data.slice(0)),
    DECODE_TIMEOUT_MS,
    'Audio decoding timed out',
  )
  const source = context.createBufferSource()
  source.buffer = buffer
  source.connect(ensureGain(context))

  const startedAt = context.currentTime + 0.04
  source.start(startedAt)
  currentSource = source

  return {
    duration: buffer.duration,
    now: () => Math.max(0, context.currentTime - startedAt),
    stop: () => {
      if (currentSource === source) {
        stopCurrentSource()
      }
    },
  }
}

export function stopSongPlayback(): void {
  stopCurrentSource()
}

function ensureGain(context: AudioContext): GainNode {
  if (!gainNode || gainNode.context !== context) {
    gainNode = context.createGain()
    gainNode.gain.value = currentVolume
    gainNode.connect(context.destination)
  }
  return gainNode
}

function clampVolume(volume: number): number {
  if (!Number.isFinite(volume)) return 0.85
  return Math.min(1, Math.max(0, volume))
}

function stopCurrentSource(): void {
  if (!currentSource) return
  try {
    currentSource.stop()
  } catch {
    // Source may already have ended.
  }
  try {
    currentSource.disconnect()
  } catch {
    // Already disconnected.
  }
  currentSource = null
}
