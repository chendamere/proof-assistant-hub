import './style.css'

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
  ctx.fillText('HALLWAY', viewWidth / 2, viewHeight / 2 - 12)

  ctx.font = '14px ui-sans-serif, system-ui, sans-serif'
  ctx.fillStyle = '#bbb'
  ctx.fillText(state, viewWidth / 2, viewHeight / 2 + 24)
}

function frame(time: number): void {
  const dt = lastTime === 0 ? 0 : (time - lastTime) / 1000
  lastTime = time
  update(dt)
  draw()
  requestAnimationFrame(frame)
}

function boot(): void {
  resize()
  window.addEventListener('resize', resize)
  setState('menu')
  requestAnimationFrame(frame)
}

boot()
