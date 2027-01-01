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
    await context.resume()
  }

  stopCurrentSource()
  setSongVolume(volume)
  const buffer = await context.decodeAudioData(data.slice(0))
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
