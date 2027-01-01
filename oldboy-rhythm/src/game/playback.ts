/** Web Audio clock for a decoded song buffer. */

export interface SongPlayback {
  duration: number
  now: () => number
  stop: () => void
}

let sharedContext: AudioContext | null = null
let currentSource: AudioBufferSourceNode | null = null

function getAudioContext(): AudioContext {
  if (!sharedContext || sharedContext.state === 'closed') {
    sharedContext = new AudioContext()
  }
  return sharedContext
}

export async function playEncodedSong(data: ArrayBuffer): Promise<SongPlayback> {
  const context = getAudioContext()
  if (context.state === 'suspended') {
    await context.resume()
  }

  stopCurrentSource()
  const buffer = await context.decodeAudioData(data.slice(0))
  const source = context.createBufferSource()
  source.buffer = buffer
  source.connect(context.destination)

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
