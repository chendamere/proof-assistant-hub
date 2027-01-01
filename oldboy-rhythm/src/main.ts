import './style.css'
import { createDemoBeat } from './audio/analyze.ts'
import { pregenerateFromEncodedAudio, type LaneId, type PregeneratedSession } from './chart/generate.ts'
import { playEncodedSong, stopSongPlayback, type SongPlayback } from './game/playback.ts'
import {
  createSession,
  laneForKey,
  pressLane,
  resetSession,
  snapshot,
  tickSession,
  type PlaySession,
  type SessionSnapshot,
} from './game/session.ts'
import {
  createFightView,
  decayFightView,
  drawFightView,
  resetFightView,
  updateFightView,
  type FightRenderInfo,
} from './render/fight.ts'
import { drawHud } from './render/hud.ts'

/** Player-flow states from the HALLWAY plan. Later work fills in each screen. */
export type GameState =
  | 'boot'
  | 'menu'
  | 'drop'
  | 'analyze'
  | 'ready'
  | 'play'
  | 'win'
  | 'fail'

export interface ReadySummary {
  songLength: number
  estimatedBpm: number
  noteCount: number
}

interface ButtonHit {
  id: 'start' | 'restart' | 'return'
  x: number
  y: number
  w: number
  h: number
}

const canvasEl = document.querySelector<HTMLCanvasElement>('#game')
if (!canvasEl) {
  throw new Error('Missing #game canvas')
}
const canvas: HTMLCanvasElement = canvasEl

const context = canvas.getContext('2d')
if (!context) {
  throw new Error('Canvas 2D is required')
}
const ctx: CanvasRenderingContext2D = context

let state: GameState = 'boot'
let lastTime = 0
let viewWidth = 0
let viewHeight = 0
let statusLine = 'analyzing demo beat'
let readySummary: ReadySummary | null = null
let pregenerated: PregeneratedSession | null = null
let songWav: ArrayBuffer | null = null
let session: PlaySession | null = null
let playback: SongPlayback | null = null
let buttons: ButtonHit[] = []
let starting = false
const fightView = createFightView()
let fightInfo: FightRenderInfo | null = null

function setState(next: GameState): void {
  state = next
  canvas.dataset.state = next
}

function resize(): void {
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  viewWidth = window.innerWidth
  viewHeight = window.innerHeight
  canvas.width = Math.max(1, Math.floor(viewWidth * dpr))
  canvas.height = Math.max(1, Math.floor(viewHeight * dpr))
  canvas.style.width = `${viewWidth}px`
  canvas.style.height = `${viewHeight}px`
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
}

function songTime(): number {
  if (!playback) return session?.time ?? 0
  return playback.now()
}

function syncDataset(snap: SessionSnapshot | null): void {
  canvas.dataset.state = state
  if (!snap) {
    delete canvas.dataset.hp
    delete canvas.dataset.combo
    delete canvas.dataset.hits
    delete canvas.dataset.misses
    delete canvas.dataset.progress
    delete canvas.dataset.outcome
    delete canvas.dataset.zoom
    delete canvas.dataset.shake
    delete canvas.dataset.cameraX
    delete canvas.dataset.playerX
    delete canvas.dataset.playerScreenX
    delete canvas.dataset.cues
    delete canvas.dataset.motion
    return
  }
  canvas.dataset.hp = String(snap.hp)
  canvas.dataset.maxHp = String(snap.maxHp)
  canvas.dataset.combo = String(snap.combo)
  canvas.dataset.hits = String(snap.hits)
  canvas.dataset.misses = String(snap.misses)
  canvas.dataset.wrongs = String(snap.wrongs)
  canvas.dataset.progress = snap.progress.toFixed(3)
  canvas.dataset.outcome = snap.outcome
  canvas.dataset.time = snap.time.toFixed(3)
}

function update(dt: number): void {
  if (state !== 'play' || !session) {
    if (session && (state === 'fail' || state === 'win')) {
      decayFightView(fightView, dt)
    }
    syncDataset(session ? snapshot(session) : null)
    return
  }

  tickSession(session, songTime())
  const snap = snapshot(session)
  updateFightView(fightView, session, snap, dt)
  syncDataset(snap)

  if (session.outcome === 'ko') {
    stopPlayback()
    setState('fail')
    updateFightView(fightView, session, snapshot(session), 0)
    return
  }
  if (session.outcome === 'won') {
    stopPlayback()
    setState('win')
    updateFightView(fightView, session, snapshot(session), 0)
  }
}

function draw(): void {
  buttons = []
  ctx.fillStyle = '#000'
  ctx.fillRect(0, 0, viewWidth, viewHeight)

  if (state === 'ready') {
    ctx.fillStyle = '#fff'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = '600 42px ui-sans-serif, system-ui, sans-serif'
    ctx.fillText('HALLWAY', viewWidth / 2, 56)
    drawReady()
    return
  }
  if ((state === 'play' || state === 'fail' || state === 'win') && session) {
    drawFightScene(snapshot(session))
    if (state === 'fail') drawFail(snapshot(session))
    if (state === 'win') drawWin(snapshot(session))
    return
  }

  ctx.fillStyle = '#fff'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = '600 42px ui-sans-serif, system-ui, sans-serif'
  ctx.fillText('HALLWAY', viewWidth / 2, 56)

  ctx.font = '14px ui-sans-serif, system-ui, sans-serif'
  ctx.fillStyle = '#bbb'
  ctx.fillText(state, viewWidth / 2, viewHeight / 2)
  ctx.font = '16px ui-sans-serif, system-ui, sans-serif'
  ctx.fillStyle = '#eee'
  ctx.fillText(statusLine, viewWidth / 2, viewHeight / 2 + 28)
}

function drawReady(): void {
  ctx.font = '14px ui-sans-serif, system-ui, sans-serif'
  ctx.fillStyle = '#bbb'
  ctx.fillText('ready', viewWidth / 2, viewHeight / 2 - 28)

  ctx.font = '16px ui-sans-serif, system-ui, sans-serif'
  ctx.fillStyle = '#eee'
  if (readySummary) {
    const lengthLabel = `${readySummary.songLength.toFixed(2)}s`
    const bpmLabel = `${readySummary.estimatedBpm.toFixed(1)} BPM`
    const noteLabel = `${readySummary.noteCount} notes`
    ctx.fillText(`${lengthLabel}  ·  ${bpmLabel}  ·  ${noteLabel}`, viewWidth / 2, viewHeight / 2)
  }

  ctx.fillStyle = '#ccc'
  ctx.font = '15px ui-sans-serif, system-ui, sans-serif'
  ctx.fillText('Press Enter or click Start  ·  hit notes with D F J K', viewWidth / 2, viewHeight / 2 + 36)
  drawButton('start', 'Start', viewWidth / 2, viewHeight / 2 + 88, 160, 44)
}

function drawFightScene(snap: SessionSnapshot): void {
  if (!session) return
  fightInfo = drawFightView(ctx, fightView, session, snap, viewWidth, viewHeight)
  drawHud(ctx, snap, viewWidth, viewHeight)
  ctx.fillStyle = '#fff'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = '600 18px ui-sans-serif, system-ui, sans-serif'
  ctx.fillText('HALLWAY', viewWidth / 2, 28)
  canvas.dataset.zoom = fightInfo.zoom.toFixed(3)
  canvas.dataset.shake = fightInfo.shake.toFixed(3)
  canvas.dataset.cameraX = fightInfo.cameraX.toFixed(2)
  canvas.dataset.playerX = fightInfo.playerWorldX.toFixed(2)
  canvas.dataset.playerScreenX = fightInfo.playerScreenX.toFixed(2)
  canvas.dataset.motion = fightInfo.playerMotion
  canvas.dataset.cues = fightInfo.cues.map((cue) => `${cue.lane}:${cue.side}:${cue.strike}`).join(',')
}

function drawFail(snap: SessionSnapshot): void {
  ctx.fillStyle = '#fff'
  ctx.font = '600 36px ui-sans-serif, system-ui, sans-serif'
  ctx.fillText('KO', viewWidth / 2, viewHeight / 2 - 48)

  ctx.font = '16px ui-sans-serif, system-ui, sans-serif'
  ctx.fillStyle = '#ccc'
  ctx.fillText(`HP 0  ·  ${snap.hits} hits  ·  ${snap.misses + snap.wrongs} misses`, viewWidth / 2, viewHeight / 2 - 8)
  ctx.fillStyle = '#999'
  ctx.fillText('R Restart    Esc Return', viewWidth / 2, viewHeight / 2 + 24)

  drawButton('restart', 'Restart', viewWidth / 2 - 100, viewHeight / 2 + 84, 160, 44)
  drawButton('return', 'Return', viewWidth / 2 + 100, viewHeight / 2 + 84, 160, 44)
}

function drawWin(snap: SessionSnapshot): void {
  ctx.fillStyle = '#fff'
  ctx.font = '600 36px ui-sans-serif, system-ui, sans-serif'
  ctx.fillText('Victory', viewWidth / 2, viewHeight / 2 - 48)

  ctx.font = '16px ui-sans-serif, system-ui, sans-serif'
  ctx.fillStyle = '#ccc'
  ctx.fillText(
    `HP ${snap.hp}/${snap.maxHp}  ·  ${snap.hits} hits  ·  combo ${snap.maxCombo}`,
    viewWidth / 2,
    viewHeight / 2 - 8,
  )
  ctx.fillStyle = '#999'
  ctx.fillText('Esc or Enter to Return', viewWidth / 2, viewHeight / 2 + 24)
  drawButton('return', 'Return', viewWidth / 2, viewHeight / 2 + 84, 160, 44)
}

function drawButton(
  id: ButtonHit['id'],
  label: string,
  cx: number,
  cy: number,
  w: number,
  h: number,
): void {
  const x = cx - w / 2
  const y = cy - h / 2
  buttons.push({ id, x, y, w, h })
  ctx.strokeStyle = '#fff'
  ctx.lineWidth = 2
  ctx.strokeRect(x, y, w, h)
  ctx.fillStyle = '#fff'
  ctx.font = '600 16px ui-sans-serif, system-ui, sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(label, cx, cy)
}

function frame(time: number): void {
  const dt = lastTime === 0 ? 0 : (time - lastTime) / 1000
  lastTime = time
  update(dt)
  draw()
  requestAnimationFrame(frame)
}

async function runPregen(): Promise<void> {
  setState('analyze')
  statusLine = 'decoding and charting demo beat'
  try {
    const demo = createDemoBeat()
    songWav = demo.wav
    const generated = await pregenerateFromEncodedAudio(demo.wav.slice(0))
    pregenerated = generated
    readySummary = {
      songLength: generated.chart.songLength,
      estimatedBpm: generated.chart.estimatedBpm,
      noteCount: generated.chart.noteCount,
    }
    statusLine = 'chart ready'
    setState('ready')
    canvas.dataset.songLength = readySummary.songLength.toFixed(3)
    canvas.dataset.estimatedBpm = readySummary.estimatedBpm.toFixed(1)
    canvas.dataset.noteCount = String(readySummary.noteCount)
    canvas.dataset.fightCount = String(generated.chart.fight.length)
    canvas.dataset.onsetCount = String(generated.analysis.onsets.length)
    console.info('HALLWAY pregen', {
      ...readySummary,
      fightEvents: generated.chart.fight.length,
      onsets: generated.analysis.onsets.length,
      demoBpm: demo.bpm,
    })
  } catch (error) {
    statusLine = error instanceof Error ? error.message : 'analysis failed'
    console.error(error)
  }
}

async function startPlay(): Promise<void> {
  if (!pregenerated || !songWav || starting) return
  if (state !== 'ready' && state !== 'fail') return
  starting = true
  try {
    stopPlayback()
    session = createSession(pregenerated.chart)
    resetFightView(fightView)
    fightInfo = null
    playback = await playEncodedSong(songWav)
    setState('play')
    syncDataset(snapshot(session))
  } catch (error) {
    statusLine = error instanceof Error ? error.message : 'playback failed'
    console.error(error)
    setState('ready')
  } finally {
    starting = false
  }
}

function restartPlay(): void {
  if (!session || !songWav) return
  resetSession(session)
  resetFightView(fightView)
  fightInfo = null
  void (async () => {
    try {
      stopPlayback()
      playback = await playEncodedSong(songWav as ArrayBuffer)
      setState('play')
      syncDataset(snapshot(session as PlaySession))
    } catch (error) {
      statusLine = error instanceof Error ? error.message : 'playback failed'
      console.error(error)
      setState('ready')
    }
  })()
}

function returnToReady(): void {
  stopPlayback()
  session = null
  resetFightView(fightView)
  fightInfo = null
  setState('ready')
  syncDataset(null)
}

function stopPlayback(): void {
  playback?.stop()
  playback = null
  stopSongPlayback()
}

function handleLanePress(lane: LaneId): void {
  if (state !== 'play' || !session) return
  pressLane(session, lane, songTime())
  const snap = snapshot(session)
  updateFightView(fightView, session, snap, 0)
  syncDataset(snap)
  if (session.outcome === 'ko') {
    stopPlayback()
    setState('fail')
  }
}

function onKeyDown(event: KeyboardEvent): void {
  if (event.repeat) return
  const key = event.key

  if (state === 'ready' && (key === 'Enter' || key === ' ')) {
    event.preventDefault()
    void startPlay()
    return
  }

  if (state === 'play' && session) {
    const lane = laneForKey(session.config.keys, key)
    if (lane) {
      event.preventDefault()
      handleLanePress(lane)
    }
    return
  }

  if (state === 'fail') {
    if (key === 'r' || key === 'R' || key === 'Enter') {
      event.preventDefault()
      restartPlay()
      return
    }
    if (key === 'Escape') {
      event.preventDefault()
      returnToReady()
    }
    return
  }

  if (state === 'win' && (key === 'Escape' || key === 'Enter' || key === ' ')) {
    event.preventDefault()
    returnToReady()
  }
}

function onPointerDown(event: PointerEvent): void {
  const rect = canvas.getBoundingClientRect()
  const x = event.clientX - rect.left
  const y = event.clientY - rect.top
  const hit = buttons.find((button) => x >= button.x && x <= button.x + button.w && y >= button.y && y <= button.y + button.h)
  if (!hit) {
    if (state === 'ready') void startPlay()
    return
  }
  if (hit.id === 'start') void startPlay()
  if (hit.id === 'restart') restartPlay()
  if (hit.id === 'return') returnToReady()
}

function boot(): void {
  resize()
  window.addEventListener('resize', resize)
  window.addEventListener('keydown', onKeyDown)
  canvas.addEventListener('pointerdown', onPointerDown)
  setState('menu')
  requestAnimationFrame(frame)
  void runPregen()
}

boot()

export function getPregeneratedSession(): PregeneratedSession | null {
  return pregenerated
}

export function getPlaySession(): PlaySession | null {
  return session
}

declare global {
  interface Window {
    hallwayDebug?: {
      state: () => GameState
      snapshot: () => SessionSnapshot | null
      chart: () => PregeneratedSession['chart'] | null
      songTime: () => number
      start: () => Promise<void>
      press: (lane: LaneId) => void
      restart: () => void
      returnToReady: () => void
      render: () => FightRenderInfo | null
    }
  }
}

window.hallwayDebug = {
  state: () => state,
  snapshot: () => (session ? snapshot(session) : null),
  chart: () => pregenerated?.chart ?? null,
  songTime,
  start: () => startPlay(),
  press: (lane) => handleLanePress(lane),
  restart: () => restartPlay(),
  returnToReady: () => returnToReady(),
  render: () => fightInfo,
}
