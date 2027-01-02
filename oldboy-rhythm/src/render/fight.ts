/** Camera-locked hallway fight: enemies are the DFJK note highway. */

import type { FightEvent, LaneId, StrikeHeight, ThreatSide } from '../chart/generate.ts'
import type { LiveNote, PlaySession, SessionSnapshot } from '../game/session.ts'
import { drawHallway, hallwayLayout, type HallwayLayout } from './hallway.ts'
import {
  approachPose,
  attackPose,
  BLOCK_POSE,
  easeOut,
  KNOCKDOWN_POSE,
  lerpPose,
  reactPose,
  walkPose,
  type PlayerMotion,
  type StickPose,
} from './pose.ts'
import { drawStickFigure, figureHeadY } from './stick.ts'

const WALK_SPEED = 118
const PLAYER_SCREEN_RATIO = 0.46
const SPAWN_DIST = 470
const CONTACT_DIST = 78
const HIT_STOP = 0.09
const ATTACK_TIME = 0.22
const REACT_TIME = 0.42
const AFTERMATH = 0.78
const ZOOM_PEAK = 1.12
const ZOOM_DECAY = 2.6
const SHAKE_PEAK = 18
const SHAKE_DECAY = 7.5

export interface FightCue {
  noteIndex: number
  lane: LaneId
  side: ThreatSide
  strike: StrikeHeight
  dist: number
  timeToHit: number
}

export interface FightRenderInfo {
  cameraX: number
  zoom: number
  shake: number
  playerWorldX: number
  playerScreenX: number
  playerMotion: PlayerMotion
  cues: FightCue[]
}

interface Aftermath {
  judgedAt: number
  hit: boolean
  lane: LaneId
  side: ThreatSide
  strike: StrikeHeight
}

export interface FightView {
  lastHits: number
  lastMisses: number
  lastWrongs: number
  motion: PlayerMotion
  motionAge: number
  motionFacing: 1 | -1
  hitStop: number
  zoom: number
  shake: number
  shakePhase: number
  aftermath: Map<number, Aftermath>
  frozenTime: number | null
}

export function createFightView(): FightView {
  return {
    lastHits: 0,
    lastMisses: 0,
    lastWrongs: 0,
    motion: 'walk',
    motionAge: 0,
    motionFacing: 1,
    hitStop: 0,
    zoom: 1,
    shake: 0,
    shakePhase: 0,
    aftermath: new Map(),
    frozenTime: null,
  }
}

export function resetFightView(view: FightView): void {
  view.lastHits = 0
  view.lastMisses = 0
  view.lastWrongs = 0
  view.motion = 'walk'
  view.motionAge = 0
  view.motionFacing = 1
  view.hitStop = 0
  view.zoom = 1
  view.shake = 0
  view.shakePhase = 0
  view.aftermath.clear()
  view.frozenTime = null
}

export function updateFightView(
  view: FightView,
  session: PlaySession,
  snap: SessionSnapshot,
  dt: number,
): void {
  const step = Math.min(0.05, Math.max(0, dt))
  if (snap.outcome !== 'playing' && view.frozenTime === null) {
    view.frozenTime = snap.time
  }

  if (snap.hits > view.lastHits) {
    const lane = snap.lastLane ?? 'J'
    view.motion = strikeMotion(lane)
    view.motionAge = 0
    view.motionFacing = sideForLane(lane) === 'left' ? -1 : 1
    view.hitStop = HIT_STOP
    view.zoom = ZOOM_PEAK
    captureAftermath(view, session, snap.time)
    const hitSide = latestAftermathSide(view)
    if (hitSide) view.motionFacing = hitSide === 'left' ? -1 : 1
  } else if (snap.misses > view.lastMisses || snap.wrongs > view.lastWrongs) {
    view.motion = 'react'
    view.motionAge = 0
    view.shake = SHAKE_PEAK
    captureAftermath(view, session, snap.time)
    const missSide = latestAftermathSide(view)
    view.motionFacing = missSide === 'left' ? -1 : 1
  }

  view.lastHits = snap.hits
  view.lastMisses = snap.misses
  view.lastWrongs = snap.wrongs

  if (view.hitStop > 0) {
    view.hitStop = Math.max(0, view.hitStop - step)
  } else {
    view.motionAge += step
    if (view.motion === 'punch' || view.motion === 'kick') {
      if (view.motionAge >= ATTACK_TIME) view.motion = nextIdle(session, snap.time)
    } else if (view.motion === 'react') {
      if (view.motionAge >= REACT_TIME) view.motion = nextIdle(session, snap.time)
    } else {
      view.motion = nextIdle(session, snap.time)
    }
  }

  decayCamera(view, step)
}

export function decayFightView(view: FightView, dt: number): void {
  decayCamera(view, Math.min(0.05, Math.max(0, dt)))
}

function decayCamera(view: FightView, step: number): void {
  view.zoom += (1 - view.zoom) * Math.min(1, step * ZOOM_DECAY)
  if (Math.abs(view.zoom - 1) < 0.001) view.zoom = 1
  view.shake = Math.max(0, view.shake - step * SHAKE_PEAK * SHAKE_DECAY)
  view.shakePhase += step * 46
}

export function drawFightView(
  ctx: CanvasRenderingContext2D,
  view: FightView,
  session: PlaySession,
  snap: SessionSnapshot,
  viewWidth: number,
  viewHeight: number,
): FightRenderInfo {
  const layout = hallwayLayout(viewWidth, viewHeight)
  const time = view.frozenTime ?? snap.time
  const playerWorldX = playerXAt(time)
  const playerScreenX = viewWidth * PLAYER_SCREEN_RATIO
  const cameraX = playerWorldX - playerScreenX
  const shakeDir = Math.sin(view.shakePhase) >= 0 ? 1 : -1
  const shakeX = view.shake * shakeDir
  const shakeY = view.shake * 0.55 * (Math.cos(view.shakePhase) >= 0 ? 1 : -1)

  ctx.save()
  ctx.translate(shakeX, shakeY)
  ctx.translate(playerScreenX, layout.floorY)
  ctx.scale(view.zoom, view.zoom)
  ctx.translate(-playerScreenX, -layout.floorY)

  drawHallway(ctx, layout, cameraX)

  const cues: FightCue[] = []
  for (const note of session.notes) {
    const event = session.chart.fight[note.index]
    if (!event) continue
    drawEnemy(ctx, view, note, event, time, playerWorldX, cameraX, layout, cues, session.config.keys[event.lane])
  }

  const playerPose = poseForPlayer(view, time)
  const playerFacing: 1 | -1 =
    view.motion === 'punch' || view.motion === 'kick' || view.motion === 'react'
      ? view.motionFacing
      : 1
  drawStickFigure(ctx, {
    x: playerScreenX,
    floorY: layout.floorY,
    pose: playerPose,
    facing: playerFacing,
    color: '#fff',
    lineWidth: 3.6,
    scale: 1.12,
  })

  drawKeyPrompt(ctx, session, snap, playerScreenX, layout.floorY)
  ctx.restore()

  ctx.fillStyle = '#000'
  ctx.fillRect(0, 0, viewWidth, layout.bandTop)
  ctx.fillRect(0, layout.bandBottom, viewWidth, viewHeight - layout.bandBottom)

  return {
    cameraX,
    zoom: view.zoom,
    shake: view.shake,
    playerWorldX,
    playerScreenX,
    playerMotion: view.motion,
    cues,
  }
}

function drawEnemy(
  ctx: CanvasRenderingContext2D,
  view: FightView,
  note: LiveNote,
  event: FightEvent,
  time: number,
  playerWorldX: number,
  cameraX: number,
  layout: HallwayLayout,
  cues: FightCue[],
  keyLabel: string,
): void {
  const after = view.aftermath.get(note.index)
  const sideSign = event.side === 'left' ? -1 : 1
  const facing: 1 | -1 = event.side === 'left' ? 1 : -1

  if (after) {
    const age = time - after.judgedAt
    if (age > AFTERMATH) return
    const fade = 1 - easeOut(age / AFTERMATH)
    const dist = CONTACT_DIST + (after.hit ? age * 210 : age * 36)
    const worldX = playerWorldX + sideSign * dist
    const screenX = worldX - cameraX
    const lift = after.hit && after.strike === 'high' ? -age * 70 + age * age * 90 : age * 18
    const pose = after.hit
      ? after.strike === 'low'
        ? KNOCKDOWN_POSE
        : lerpPose(approachPose(after.strike, 0.4, 1), KNOCKDOWN_POSE, Math.min(1, age / 0.22))
      : approachPose(after.strike, 0.2, 1)
    ctx.save()
    if (after.hit && after.strike === 'low') {
      ctx.translate(screenX, layout.floorY)
      ctx.rotate(sideSign * Math.min(1.2, age * 2.4))
      ctx.translate(-screenX, -layout.floorY)
    }
    drawStickFigure(ctx, {
      x: screenX,
      floorY: layout.floorY + Math.max(0, lift),
      pose,
      facing,
      color: '#d8d8d8',
      alpha: fade,
      scale: 1.08,
    })
    ctx.restore()
    return
  }

  if (note.judged) return
  if (time + 1e-4 < event.spawnTime) return

  const span = Math.max(0.08, event.time - event.spawnTime)
  const u = clamp01((time - event.spawnTime) / span)
  const dist = SPAWN_DIST + (CONTACT_DIST - SPAWN_DIST) * u
  const worldX = playerWorldX + sideSign * dist
  const screenX = worldX - cameraX
  if (screenX < -80 || screenX > layout.viewWidth + 80) {
    cues.push({
      noteIndex: note.index,
      lane: event.lane,
      side: event.side,
      strike: event.strike,
      dist,
      timeToHit: event.time - time,
    })
    return
  }

  const closeness = clamp01((u - 0.35) / 0.65)
  const pose = approachPose(event.strike, time * 2.4 + note.index * 0.17, closeness)
  drawStickFigure(ctx, {
    x: screenX,
    floorY: layout.floorY,
    pose,
    facing,
    color: '#ececec',
    scale: 1.08,
  })
  drawGlyph(ctx, keyLabel, event.strike, screenX, figureHeadY(layout.floorY, pose, 1.08))
  cues.push({
    noteIndex: note.index,
    lane: event.lane,
    side: event.side,
    strike: event.strike,
    dist,
    timeToHit: event.time - time,
  })
}

function drawGlyph(
  ctx: CanvasRenderingContext2D,
  label: string,
  strike: StrikeHeight,
  x: number,
  headY: number,
): void {
  const y = headY - (strike === 'high' ? 18 : 10)
  ctx.save()
  ctx.strokeStyle = '#fff'
  ctx.fillStyle = '#fff'
  ctx.lineWidth = 1.6
  ctx.beginPath()
  ctx.arc(x, y, 11, 0, Math.PI * 2)
  ctx.stroke()
  ctx.font = '700 13px ui-sans-serif, system-ui, sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(label.length === 1 ? label.toUpperCase() : label, x, y + 0.5)
  ctx.restore()
}

function drawKeyPrompt(
  ctx: CanvasRenderingContext2D,
  session: PlaySession,
  snap: SessionSnapshot,
  playerScreenX: number,
  floorY: number,
): void {
  const upcoming = session.notes.find((note) => !note.judged)
  const keys: LaneId[] = ['D', 'F', 'J', 'K']
  ctx.save()
  ctx.font = '600 12px ui-sans-serif, system-ui, sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  keys.forEach((lane, index) => {
    const x = playerScreenX - 36 + index * 24
    const y = floorY + 22
    const active = upcoming?.lane === lane && upcoming.time - snap.time < 0.55
    const label = session.config.keys[lane]
    ctx.fillStyle = active ? '#fff' : '#777'
    ctx.fillText(label.length === 1 ? label.toUpperCase() : label, x, y)
  })
  ctx.restore()
}

function poseForPlayer(view: FightView, time: number): StickPose {
  if (view.motion === 'punch') return attackPose('punch', Math.min(1, view.motionAge / ATTACK_TIME))
  if (view.motion === 'kick') return attackPose('kick', Math.min(1, view.motionAge / ATTACK_TIME))
  if (view.motion === 'react') return reactPose(Math.min(1, view.motionAge / REACT_TIME))
  if (view.motion === 'block') return BLOCK_POSE
  return walkPose((time * WALK_SPEED) / 46)
}

function nextIdle(session: PlaySession, time: number): PlayerMotion {
  const upcoming = session.notes.find((note) => !note.judged)
  if (upcoming && upcoming.time - time < 0.38 && upcoming.time - time > -0.05) return 'block'
  return 'walk'
}

function captureAftermath(view: FightView, session: PlaySession, time: number): void {
  for (const note of session.notes) {
    if (!note.judged || view.aftermath.has(note.index)) continue
    const event = session.chart.fight[note.index]
    if (!event) continue
    view.aftermath.set(note.index, {
      judgedAt: time,
      hit: note.hit,
      lane: note.lane,
      side: event.side,
      strike: event.strike,
    })
  }
}

function latestAftermathSide(view: FightView): ThreatSide | null {
  let latest: Aftermath | null = null
  for (const item of view.aftermath.values()) {
    if (!latest || item.judgedAt >= latest.judgedAt) latest = item
  }
  return latest?.side ?? null
}

function strikeMotion(lane: LaneId): PlayerMotion {
  return lane === 'D' || lane === 'K' ? 'kick' : 'punch'
}

function sideForLane(lane: LaneId): ThreatSide {
  return lane === 'D' || lane === 'F' ? 'left' : 'right'
}

function playerXAt(time: number): number {
  return 160 + Math.max(0, time) * WALK_SPEED
}

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value))
}
