import './style.css'
import { analyzeAudio, createDemoBeat } from './audio/analyze.ts'
import { generateChart, type LaneId, type PregeneratedSession } from './chart/generate.ts'
import { playEncodedSong, setSongVolume, stopSongPlayback, type SongPlayback } from './game/playback.ts'
import {
  createSession,
  laneForKey,
  pressLane,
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
import { firstAudioFile, readLocalAudio } from './ui/drop.ts'
import { Overlay } from './ui/overlay.ts'
import {
  gameplayFromSettings,
  loadSettings,
  saveSettings,
  type PlayerSettings,
} from './ui/settings.ts'

/** Player-flow states from the HALLWAY plan. */
export type GameState =
  | 'boot'
  | 'menu'
  | 'drop'
  | 'analyze'
  | 'ready'
  | 'play'
  | 'win'
  | 'fail'
  | 'settings'

export interface ReadySummary {
  songLength: number
  estimatedBpm: number
  noteCount: number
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

const uiRoot = document.querySelector<HTMLElement>('#ui')
if (!uiRoot) {
  throw new Error('Missing #ui overlay')
}

const fileInputEl = document.querySelector<HTMLInputElement>('#audio-file')
if (!fileInputEl) {
  throw new Error('Missing #audio-file input')
}
const fileInput: HTMLInputElement = fileInputEl

let state: GameState = 'boot'
let lastTime = 0
let viewWidth = 0
let viewHeight = 0
let readySummary: ReadySummary | null = null
let pregenerated: PregeneratedSession | null = null
let songWav: ArrayBuffer | null = null
let songTitle = 'Demo beat'
let session: PlaySession | null = null
let playback: SongPlayback | null = null
let starting = false
let settings: PlayerSettings = loadSettings()
let settingsReturn: 'menu' | 'ready' = 'menu'
const fightView = createFightView()
let fightInfo: FightRenderInfo | null = null

const overlay = new Overlay(uiRoot, settings, {
  playDemo: () => {
    void prepareDemo()
  },
  pickFile: () => fileInput.click(),
  openSettings: () => openSettings(),
  closeSettings: () => closeSettings(),
  startPlay: () => {
    void startPlay()
  },
  backToMenu: () => returnToMenu(),
  restart: () => restartPlay(),
  settingsChanged: (next) => applySettings(next),
  dropFile: (file) => {
    void prepareDroppedFile(file)
  },
})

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
  return playback.now() - settings.offsetMs / 1000
}

function syncDataset(snap: SessionSnapshot | null): void {
  canvas.dataset.state = state
  canvas.dataset.difficulty = settings.difficulty
  canvas.dataset.offsetMs = String(settings.offsetMs)
  canvas.dataset.songVolume = settings.volume.toFixed(2)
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
    overlay.showFail(snapshot(session))
    updateFightView(fightView, session, snapshot(session), 0)
    return
  }
  if (session.outcome === 'won') {
    stopPlayback()
    setState('win')
    overlay.showWin(snapshot(session))
    updateFightView(fightView, session, snapshot(session), 0)
  }
}

function draw(): void {
  ctx.fillStyle = '#000'
  ctx.fillRect(0, 0, viewWidth, viewHeight)

  if ((state === 'play' || state === 'fail' || state === 'win') && session) {
    drawFightScene(snapshot(session))
  }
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

function frame(time: number): void {
  const dt = lastTime === 0 ? 0 : (time - lastTime) / 1000
  lastTime = time
  update(dt)
  draw()
  requestAnimationFrame(frame)
}

function showMenu(error = ''): void {
  stopPlayback()
  session = null
  resetFightView(fightView)
  fightInfo = null
  setState('menu')
  overlay.showMenu(error)
  syncDataset(null)
}

function openSettings(): void {
  settingsReturn = state === 'ready' ? 'ready' : 'menu'
  setState('settings')
  overlay.setSettings(settings)
  overlay.showSettings()
}

function closeSettings(): void {
  if (settingsReturn === 'ready' && readySummary && pregenerated) {
    setState('ready')
    overlay.showReady(
      {
        title: songTitle,
        songLength: readySummary.songLength,
        estimatedBpm: readySummary.estimatedBpm,
        noteCount: readySummary.noteCount,
      },
      settings,
    )
    return
  }
  showMenu()
}

function applySettings(next: PlayerSettings): void {
  settings = next
  saveSettings(settings)
  setSongVolume(settings.volume)
  canvas.dataset.difficulty = settings.difficulty
  canvas.dataset.offsetMs = String(settings.offsetMs)
  canvas.dataset.songVolume = settings.volume.toFixed(2)
}

async function prepareDemo(): Promise<void> {
  try {
    const demo = createDemoBeat()
    await prepareAudio(demo.wav, 'Demo beat')
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Could not prepare the demo beat'
    showMenu(message)
  }
}

async function prepareDroppedFile(file: File): Promise<void> {
  try {
    setState('drop')
    overlay.showLoading('Reading local audio')
    const local = await readLocalAudio(file)
    await prepareAudio(local.data, local.name)
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Could not read that file'
    showMenu(message)
  }
}

async function prepareAudio(data: ArrayBuffer, title: string): Promise<void> {
  setState('analyze')
  overlay.showLoading('Decoding audio')
  await nextFrame()
  try {
    overlay.setLoadingStatus('Analyzing beats and estimating BPM')
    await nextFrame()
    const analysis = await withTimeout(
      analyzeAudio(data.slice(0)),
      45000,
      'Analysis timed out',
    )
    overlay.setLoadingStatus('Pregenerating chart and fight timeline')
    await nextFrame()
    const chart = generateChart(analysis)
    songWav = data.slice(0)
    songTitle = title
    pregenerated = { analysis, chart }
    readySummary = {
      songLength: chart.songLength,
      estimatedBpm: chart.estimatedBpm,
      noteCount: chart.noteCount,
    }
    setState('ready')
    canvas.dataset.songLength = readySummary.songLength.toFixed(3)
    canvas.dataset.estimatedBpm = readySummary.estimatedBpm.toFixed(1)
    canvas.dataset.noteCount = String(readySummary.noteCount)
    canvas.dataset.fightCount = String(chart.fight.length)
    canvas.dataset.onsetCount = String(analysis.onsets.length)
    canvas.dataset.songName = title
    overlay.showReady(
      {
        title,
        songLength: readySummary.songLength,
        estimatedBpm: readySummary.estimatedBpm,
        noteCount: readySummary.noteCount,
      },
      settings,
    )
    console.info('HALLWAY pregen', {
      ...readySummary,
      fightEvents: chart.fight.length,
      onsets: analysis.onsets.length,
      title,
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'analysis failed'
    console.error(error)
    showMenu(message)
  }
}

async function startPlay(): Promise<void> {
  if (!pregenerated || !songWav || starting) return
  if (state !== 'ready' && state !== 'fail') return
  starting = true
  try {
    stopPlayback()
    session = createSession(pregenerated.chart, gameplayFromSettings(settings))
    resetFightView(fightView)
    fightInfo = null
    playback = await playEncodedSong(songWav, settings.volume)
    overlay.hide()
    setState('play')
    syncDataset(snapshot(session))
  } catch (error) {
    console.error(error)
    setState('ready')
    if (readySummary) {
      overlay.showReady(
        {
          title: songTitle,
          songLength: readySummary.songLength,
          estimatedBpm: readySummary.estimatedBpm,
          noteCount: readySummary.noteCount,
        },
        settings,
      )
    }
  } finally {
    starting = false
  }
}

function restartPlay(): void {
  if (!pregenerated || !songWav) return
  resetFightView(fightView)
  fightInfo = null
  void (async () => {
    try {
      stopPlayback()
      session = createSession(pregenerated.chart, gameplayFromSettings(settings))
      playback = await playEncodedSong(songWav as ArrayBuffer, settings.volume)
      overlay.hide()
      setState('play')
      syncDataset(snapshot(session as PlaySession))
    } catch (error) {
      console.error(error)
      returnToMenu()
    }
  })()
}

function returnToMenu(): void {
  showMenu()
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
    overlay.showFail(snap)
  }
}

function onKeyDown(event: KeyboardEvent): void {
  if (event.repeat) return
  const key = event.key

  if (state === 'settings') return

  if (state === 'ready' && (key === 'Enter' || key === ' ')) {
    event.preventDefault()
    void startPlay()
    return
  }

  if (state === 'ready' && key === 'Escape') {
    event.preventDefault()
    returnToMenu()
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
      returnToMenu()
    }
    return
  }

  if (state === 'win' && (key === 'Escape' || key === 'Enter' || key === ' ')) {
    event.preventDefault()
    returnToMenu()
  }
}

function onFilePicked(): void {
  const file = firstAudioFile(fileInput.files)
  fileInput.value = ''
  if (file) void prepareDroppedFile(file)
}

function nextFrame(): Promise<void> {
  return new Promise((resolve) => {
    let settled = false
    const finish = () => {
      if (settled) return
      settled = true
      resolve()
    }
    requestAnimationFrame(() => finish())
    setTimeout(finish, 50)
  })
}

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

function boot(): void {
  resize()
  applySettings(settings)
  window.addEventListener('resize', resize)
  window.addEventListener('keydown', onKeyDown)
  fileInput.addEventListener('change', onFilePicked)
  setState('menu')
  overlay.showMenu()
  requestAnimationFrame(frame)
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
      returnToMenu: () => void
      playDemo: () => Promise<void>
      dropFile: (file: File) => Promise<void>
      settings: () => PlayerSettings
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
  returnToReady: () => {
    if (readySummary && pregenerated) {
      stopPlayback()
      session = null
      resetFightView(fightView)
      fightInfo = null
      setState('ready')
      overlay.showReady(
        {
          title: songTitle,
          songLength: readySummary.songLength,
          estimatedBpm: readySummary.estimatedBpm,
          noteCount: readySummary.noteCount,
        },
        settings,
      )
      syncDataset(null)
    } else {
      returnToMenu()
    }
  },
  returnToMenu: () => returnToMenu(),
  playDemo: () => prepareDemo(),
  dropFile: (file) => prepareDroppedFile(file),
  settings: () => settings,
  render: () => fightInfo,
}
