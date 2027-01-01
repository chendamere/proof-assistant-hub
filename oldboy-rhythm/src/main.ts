import './style.css'
import { pregenerateDemoChart, type PregeneratedSession } from './chart/generate.ts'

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

function setState(next: GameState): void {
  state = next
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

function update(_dt: number): void {
  // Gameplay, timing, and health belong to later work.
}

function draw(): void {
  ctx.fillStyle = '#000'
  ctx.fillRect(0, 0, viewWidth, viewHeight)

  ctx.fillStyle = '#fff'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = '600 42px ui-sans-serif, system-ui, sans-serif'
  ctx.fillText('HALLWAY', viewWidth / 2, viewHeight / 2 - 36)

  ctx.font = '14px ui-sans-serif, system-ui, sans-serif'
  ctx.fillStyle = '#bbb'
  ctx.fillText(state, viewWidth / 2, viewHeight / 2)

  ctx.font = '16px ui-sans-serif, system-ui, sans-serif'
  ctx.fillStyle = '#eee'
  if (readySummary) {
    const lengthLabel = `${readySummary.songLength.toFixed(2)}s`
    const bpmLabel = `${readySummary.estimatedBpm.toFixed(1)} BPM`
    const noteLabel = `${readySummary.noteCount} notes`
    ctx.fillText(`${lengthLabel}  ·  ${bpmLabel}  ·  ${noteLabel}`, viewWidth / 2, viewHeight / 2 + 28)
  } else {
    ctx.fillText(statusLine, viewWidth / 2, viewHeight / 2 + 28)
  }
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
    const session = await pregenerateDemoChart()
    pregenerated = session
    readySummary = {
      songLength: session.chart.songLength,
      estimatedBpm: session.chart.estimatedBpm,
      noteCount: session.chart.noteCount,
    }
    statusLine = 'chart ready'
    setState('ready')
    canvas.dataset.songLength = readySummary.songLength.toFixed(3)
    canvas.dataset.estimatedBpm = readySummary.estimatedBpm.toFixed(1)
    canvas.dataset.noteCount = String(readySummary.noteCount)
    canvas.dataset.fightCount = String(session.chart.fight.length)
    canvas.dataset.onsetCount = String(session.analysis.onsets.length)
    console.info('HALLWAY pregen', {
      ...readySummary,
      fightEvents: session.chart.fight.length,
      onsets: session.analysis.onsets.length,
      demoBpm: session.demoBpm,
    })
  } catch (error) {
    statusLine = error instanceof Error ? error.message : 'analysis failed'
    console.error(error)
  }
}

function boot(): void {
  resize()
  window.addEventListener('resize', resize)
  setState('menu')
  requestAnimationFrame(frame)
  void runPregen()
}

boot()

export function getPregeneratedSession(): PregeneratedSession | null {
  return pregenerated
}
