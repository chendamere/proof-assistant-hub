/** Persisted player settings: difficulty, latency offset, keys, and volume. */

import {
  DEFAULT_KEYS,
  type GameplayConfig,
  type KeyMap,
} from '../game/session.ts'
import type { LaneId } from '../chart/generate.ts'

export type DifficultyId = 'easy' | 'normal' | 'hard'

export interface DifficultyPreset {
  id: DifficultyId
  label: string
  timingWindow: number
  maxHp: number
  missDamage: number
  wrongDamage: number
}

export interface PlayerSettings {
  difficulty: DifficultyId
  offsetMs: number
  volume: number
  keys: KeyMap
}

export const DIFFICULTIES: Record<DifficultyId, DifficultyPreset> = {
  easy: {
    id: 'easy',
    label: 'Easy',
    timingWindow: 0.16,
    maxHp: 130,
    missDamage: 10,
    wrongDamage: 10,
  },
  normal: {
    id: 'normal',
    label: 'Normal',
    timingWindow: 0.1,
    maxHp: 100,
    missDamage: 18,
    wrongDamage: 18,
  },
  hard: {
    id: 'hard',
    label: 'Hard',
    timingWindow: 0.065,
    maxHp: 75,
    missDamage: 25,
    wrongDamage: 25,
  },
}

export const DEFAULT_SETTINGS: PlayerSettings = {
  difficulty: 'normal',
  offsetMs: 0,
  volume: 0.85,
  keys: { ...DEFAULT_KEYS },
}

const STORAGE_KEY = 'hallway-settings'
const LANES: LaneId[] = ['D', 'F', 'J', 'K']
const OFFSET_LIMIT = 250

export function loadSettings(): PlayerSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return cloneSettings(DEFAULT_SETTINGS)
    return sanitizeSettings(JSON.parse(raw) as unknown)
  } catch {
    return cloneSettings(DEFAULT_SETTINGS)
  }
}

export function saveSettings(settings: PlayerSettings): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sanitizeSettings(settings)))
}

export function cloneSettings(settings: PlayerSettings): PlayerSettings {
  return {
    difficulty: settings.difficulty,
    offsetMs: settings.offsetMs,
    volume: settings.volume,
    keys: { ...settings.keys },
  }
}

export function gameplayFromSettings(settings: PlayerSettings): GameplayConfig {
  const preset = DIFFICULTIES[settings.difficulty]
  return {
    maxHp: preset.maxHp,
    missDamage: preset.missDamage,
    wrongDamage: preset.wrongDamage,
    timingWindow: preset.timingWindow,
    keys: { ...settings.keys },
  }
}

export function sanitizeSettings(value: unknown): PlayerSettings {
  const source = isRecord(value) ? value : {}
  const difficulty = isDifficulty(source.difficulty) ? source.difficulty : DEFAULT_SETTINGS.difficulty
  const offsetMs = clampNumber(source.offsetMs, -OFFSET_LIMIT, OFFSET_LIMIT, DEFAULT_SETTINGS.offsetMs)
  const volume = clampNumber(source.volume, 0, 1, DEFAULT_SETTINGS.volume)
  return {
    difficulty,
    offsetMs: Math.round(offsetMs),
    volume,
    keys: sanitizeKeys(source.keys),
  }
}

export function normalizeBindKey(key: string): string | null {
  const trimmed = key.trim()
  if (!trimmed || trimmed === 'Escape' || trimmed === 'Enter' || trimmed === 'Tab') return null
  if (trimmed === ' ') return ' '
  if (trimmed.length === 1) return trimmed.toLowerCase()
  return null
}

export function remapKey(settings: PlayerSettings, lane: LaneId, key: string): PlayerSettings | null {
  const normalized = normalizeBindKey(key)
  if (!normalized) return null
  const next = cloneSettings(settings)
  const taken = LANES.find((other) => other !== lane && normalizeBindKey(next.keys[other]) === normalized)
  if (taken) {
    next.keys[taken] = next.keys[lane]
  }
  next.keys[lane] = normalized
  return next
}

export function keyLabel(key: string): string {
  if (key === ' ') return 'Space'
  return key.length === 1 ? key.toUpperCase() : key
}

function sanitizeKeys(value: unknown): KeyMap {
  const source = isRecord(value) ? value : {}
  const keys: KeyMap = { ...DEFAULT_KEYS }
  const used = new Set<string>()
  for (const lane of LANES) {
    const raw = typeof source[lane] === 'string' ? source[lane] : DEFAULT_KEYS[lane]
    const normalized = normalizeBindKey(raw) ?? DEFAULT_KEYS[lane]
    if (used.has(normalized)) {
      keys[lane] = DEFAULT_KEYS[lane]
    } else {
      keys[lane] = normalized
    }
    used.add(keys[lane])
  }
  return keys
}

function isDifficulty(value: unknown): value is DifficultyId {
  return value === 'easy' || value === 'normal' || value === 'hard'
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function clampNumber(value: unknown, min: number, max: number, fallback: number): number {
  const numeric = typeof value === 'number' ? value : Number(value)
  if (!Number.isFinite(numeric)) return fallback
  return Math.min(max, Math.max(min, numeric))
}
