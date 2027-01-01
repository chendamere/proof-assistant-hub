/** Eased stick-figure key poses for the hallway fight. */

export interface StickPose {
  torso: number
  head: number
  crouch: number
  lHip: number
  lKnee: number
  rHip: number
  rKnee: number
  lShoulder: number
  lElbow: number
  rShoulder: number
  rElbow: number
}

export type PlayerMotion = 'walk' | 'punch' | 'kick' | 'block' | 'react'

const WALK_A: StickPose = {
  torso: 0.1,
  head: 0.02,
  crouch: 1,
  lHip: -0.38,
  lKnee: 0.22,
  rHip: 0.42,
  rKnee: 0.08,
  lShoulder: 0.42,
  lElbow: 0.35,
  rShoulder: -0.46,
  rElbow: 0.4,
}

const WALK_B: StickPose = {
  torso: 0.1,
  head: 0.02,
  crouch: 1,
  lHip: 0.42,
  lKnee: 0.08,
  rHip: -0.38,
  rKnee: 0.22,
  lShoulder: -0.46,
  lElbow: 0.4,
  rShoulder: 0.42,
  rElbow: 0.35,
}

export const BLOCK_POSE: StickPose = {
  torso: 0.14,
  head: 0.04,
  crouch: 7,
  lHip: -0.16,
  lKnee: 0.22,
  rHip: 0.2,
  rKnee: 0.18,
  lShoulder: 1.05,
  lElbow: 1.25,
  rShoulder: 1.22,
  rElbow: 1.32,
}

export const PUNCH_WINDUP: StickPose = {
  torso: -0.1,
  head: -0.04,
  crouch: 5,
  lHip: -0.2,
  lKnee: 0.16,
  rHip: 0.26,
  rKnee: 0.18,
  lShoulder: 0.5,
  lElbow: 0.85,
  rShoulder: -0.7,
  rElbow: 1.45,
}

export const PUNCH_HIT: StickPose = {
  torso: 0.24,
  head: 0.05,
  crouch: 3,
  lHip: -0.1,
  lKnee: 0.12,
  rHip: 0.34,
  rKnee: 0.1,
  lShoulder: 0.62,
  lElbow: 1.05,
  rShoulder: 1.48,
  rElbow: 0.06,
}

export const KICK_WINDUP: StickPose = {
  torso: -0.14,
  head: -0.02,
  crouch: 8,
  lHip: -0.06,
  lKnee: 0.1,
  rHip: 0.35,
  rKnee: 1.15,
  lShoulder: 0.8,
  lElbow: 0.65,
  rShoulder: -0.5,
  rElbow: 0.4,
}

export const KICK_HIT: StickPose = {
  torso: -0.26,
  head: -0.06,
  crouch: 4,
  lHip: -0.04,
  lKnee: 0.06,
  rHip: 1.38,
  rKnee: 0.08,
  lShoulder: 0.95,
  lElbow: 0.5,
  rShoulder: -0.62,
  rElbow: 0.35,
}

export const REACT_POSE: StickPose = {
  torso: -0.5,
  head: -0.26,
  crouch: 10,
  lHip: -0.48,
  lKnee: 0.45,
  rHip: 0.18,
  rKnee: 0.28,
  lShoulder: -0.85,
  lElbow: 0.4,
  rShoulder: 1.45,
  rElbow: 0.25,
}

export const HIGH_TELL: StickPose = {
  torso: 0.12,
  head: 0.02,
  crouch: 0,
  lHip: 0.28,
  lKnee: 0.12,
  rHip: -0.22,
  rKnee: 0.16,
  lShoulder: 2.55,
  lElbow: 0.15,
  rShoulder: 2.35,
  rElbow: 0.2,
}

export const LOW_TELL: StickPose = {
  torso: 0.38,
  head: 0.1,
  crouch: 24,
  lHip: 0.55,
  lKnee: 0.7,
  rHip: -0.12,
  rKnee: 0.85,
  lShoulder: 0.7,
  lElbow: 0.55,
  rShoulder: 0.45,
  rElbow: 0.7,
}

export const KNOCKDOWN_POSE: StickPose = {
  torso: 1.2,
  head: 0.3,
  crouch: 30,
  lHip: 0.9,
  lKnee: 0.35,
  rHip: 1.1,
  rKnee: 0.4,
  lShoulder: 1.35,
  lElbow: 0.25,
  rShoulder: 1.65,
  rElbow: 0.2,
}

export function easeInOut(t: number): number {
  const x = clamp01(t)
  return x < 0.5 ? 2 * x * x : 1 - ((-2 * x + 2) ** 2) / 2
}

export function easeOut(t: number): number {
  const x = clamp01(t)
  return 1 - (1 - x) ** 3
}

export function lerpPose(a: StickPose, b: StickPose, t: number): StickPose {
  const e = easeInOut(t)
  return {
    torso: lerp(a.torso, b.torso, e),
    head: lerp(a.head, b.head, e),
    crouch: lerp(a.crouch, b.crouch, e),
    lHip: lerp(a.lHip, b.lHip, e),
    lKnee: lerp(a.lKnee, b.lKnee, e),
    rHip: lerp(a.rHip, b.rHip, e),
    rKnee: lerp(a.rKnee, b.rKnee, e),
    lShoulder: lerp(a.lShoulder, b.lShoulder, e),
    lElbow: lerp(a.lElbow, b.lElbow, e),
    rShoulder: lerp(a.rShoulder, b.rShoulder, e),
    rElbow: lerp(a.rElbow, b.rElbow, e),
  }
}

export function walkPose(phase: number): StickPose {
  const wave = 0.5 - 0.5 * Math.cos(phase * Math.PI * 2)
  return lerpPose(WALK_A, WALK_B, wave)
}

export function attackPose(kind: 'punch' | 'kick', progress: number): StickPose {
  const windup = kind === 'punch' ? PUNCH_WINDUP : KICK_WINDUP
  const hit = kind === 'punch' ? PUNCH_HIT : KICK_HIT
  if (progress < 0.18) return lerpPose(windup, hit, progress / 0.18)
  if (progress < 0.55) return hit
  return lerpPose(hit, walkPose(0), (progress - 0.55) / 0.45)
}

export function reactPose(progress: number): StickPose {
  if (progress < 0.35) return lerpPose(BLOCK_POSE, REACT_POSE, progress / 0.35)
  return lerpPose(REACT_POSE, walkPose(0.2), (progress - 0.35) / 0.65)
}

export function approachPose(strike: 'low' | 'high', phase: number, closeness: number): StickPose {
  const tell = strike === 'high' ? HIGH_TELL : LOW_TELL
  const run = walkPose(phase)
  return lerpPose(run, tell, easeInOut(closeness))
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value))
}
