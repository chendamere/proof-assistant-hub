/** Local audio drop and file pick. Bytes stay in the browser. */

const ALLOWED_EXT = ['.mp3', '.wav', '.ogg']
const ALLOWED_TYPES = new Set([
  'audio/mpeg',
  'audio/mp3',
  'audio/wav',
  'audio/wave',
  'audio/x-wav',
  'audio/ogg',
  'application/ogg',
])

export interface LocalAudioFile {
  name: string
  data: ArrayBuffer
}

export function isAllowedAudioFile(file: File): boolean {
  const name = file.name.toLowerCase()
  if (ALLOWED_EXT.some((ext) => name.endsWith(ext))) return true
  return ALLOWED_TYPES.has(file.type)
}

export async function readLocalAudio(file: File): Promise<LocalAudioFile> {
  if (!isAllowedAudioFile(file)) {
    throw new Error('Drop an mp3, wav, or ogg file')
  }
  const data = await file.arrayBuffer()
  if (data.byteLength < 16) {
    throw new Error('That audio file is empty')
  }
  return { name: file.name, data }
}

export function firstAudioFile(list: FileList | File[] | null | undefined): File | null {
  if (!list) return null
  for (const file of list) {
    if (isAllowedAudioFile(file)) return file
  }
  return list[0] ?? null
}
