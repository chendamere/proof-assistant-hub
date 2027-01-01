/** HTML screens for menu, drop, settings, loading, ready, KO, and victory. */

import type { LaneId } from '../chart/generate.ts'
import type { SessionSnapshot } from '../game/session.ts'
import {
  DIFFICULTIES,
  keyLabel,
  remapKey,
  type DifficultyId,
  type PlayerSettings,
} from './settings.ts'

export type OverlayScreen =
  | 'hidden'
  | 'menu'
  | 'settings'
  | 'loading'
  | 'ready'
  | 'fail'
  | 'win'

export interface ReadyView {
  title: string
  songLength: number
  estimatedBpm: number
  noteCount: number
}

export interface OverlayHandlers {
  playDemo: () => void
  pickFile: () => void
  openSettings: () => void
  closeSettings: () => void
  startPlay: () => void
  backToMenu: () => void
  restart: () => void
  settingsChanged: (settings: PlayerSettings) => void
  dropFile: (file: File) => void
}

const LANES: LaneId[] = ['D', 'F', 'J', 'K']

export class Overlay {
  readonly root: HTMLElement
  private readonly handlers: OverlayHandlers
  private settings: PlayerSettings
  private screen: OverlayScreen = 'hidden'
  private listeningLane: LaneId | null = null

  constructor(root: HTMLElement, settings: PlayerSettings, handlers: OverlayHandlers) {
    this.root = root
    this.settings = settings
    this.handlers = handlers
    this.bindDropTarget(window)
    this.bindDropTarget(this.root)
    window.addEventListener('keydown', (event) => this.onKeyDown(event), true)
  }

  setSettings(settings: PlayerSettings): void {
    this.settings = settings
    if (this.screen === 'settings') this.renderSettings()
  }

  showMenu(error = ''): void {
    this.screen = 'menu'
    this.listeningLane = null
    this.root.hidden = false
    this.root.dataset.screen = 'menu'
    this.root.className = 'ui ui-menu'
    this.root.innerHTML = `
      <div class="panel">
        <p class="eyebrow">corridor fight</p>
        <h1>HALLWAY</h1>
        <p class="lede">Hit the incoming fight on D F J K. Drop a song or play the demo beat.</p>
        <div class="actions">
          <button type="button" data-action="play-demo">Play demo</button>
          <button type="button" data-action="pick-file">Drop audio</button>
          <button type="button" data-action="settings" class="ghost">Settings</button>
        </div>
        <div class="dropzone" data-dropzone>
          <strong>Drop mp3, wav, or ogg</strong>
          <span>Audio stays in this browser. Nothing is uploaded.</span>
        </div>
        <p class="error" data-error>${escapeHtml(error)}</p>
      </div>
    `
    this.bindActions()
  }

  showSettings(): void {
    this.screen = 'settings'
    this.listeningLane = null
    this.renderSettings()
  }

  showLoading(status: string): void {
    this.screen = 'loading'
    this.listeningLane = null
    this.root.hidden = false
    this.root.dataset.screen = 'loading'
    this.root.className = 'ui ui-loading'
    this.root.innerHTML = `
      <div class="panel">
        <p class="eyebrow">preparing fight</p>
        <h1>HALLWAY</h1>
        <div class="loader" aria-hidden="true"></div>
        <p class="status" data-loading-status>${escapeHtml(status)}</p>
        <p class="lede">Decoding audio, estimating BPM, and pregenerating the full chart and fight timeline.</p>
      </div>
    `
  }

  setLoadingStatus(status: string): void {
    const node = this.root.querySelector('[data-loading-status]')
    if (node) node.textContent = status
  }

  showReady(ready: ReadyView, settings: PlayerSettings): void {
    this.screen = 'ready'
    this.settings = settings
    this.listeningLane = null
    this.root.hidden = false
    this.root.dataset.screen = 'ready'
    this.root.className = 'ui ui-ready'
    const preset = DIFFICULTIES[settings.difficulty]
    this.root.innerHTML = `
      <div class="panel">
        <p class="eyebrow">ready</p>
        <h1>HALLWAY</h1>
        <p class="song-title" data-song-title>${escapeHtml(ready.title)}</p>
        <dl class="stats">
          <div>
            <dt>Song length</dt>
            <dd data-stat="length">${formatLength(ready.songLength)}</dd>
          </div>
          <div>
            <dt>Estimated BPM</dt>
            <dd data-stat="bpm">${ready.estimatedBpm.toFixed(1)}</dd>
          </div>
          <div>
            <dt>Notes</dt>
            <dd data-stat="notes">${ready.noteCount}</dd>
          </div>
        </dl>
        <p class="meta">${preset.label} · ${preset.timingWindow.toFixed(3)}s window · HP ${preset.maxHp} · offset ${formatOffset(settings.offsetMs)}</p>
        <p class="lede">Press Enter or Play. Hit notes with ${LANES.map((lane) => keyLabel(settings.keys[lane])).join(' ')}.</p>
        <div class="actions">
          <button type="button" data-action="start">Play</button>
          <button type="button" data-action="settings" class="ghost">Settings</button>
          <button type="button" data-action="menu" class="ghost">Menu</button>
        </div>
      </div>
    `
    this.bindActions()
  }

  showFail(snap: SessionSnapshot): void {
    this.screen = 'fail'
    this.root.hidden = false
    this.root.dataset.screen = 'fail'
    this.root.className = 'ui ui-end'
    this.root.innerHTML = `
      <div class="panel compact">
        <h1>KO</h1>
        <p class="lede">HP 0 · ${snap.hits} hits · ${snap.misses + snap.wrongs} misses</p>
        <p class="meta">R Restart · Esc Return</p>
        <div class="actions">
          <button type="button" data-action="restart">Restart</button>
          <button type="button" data-action="menu" class="ghost">Return</button>
        </div>
      </div>
    `
    this.bindActions()
  }

  showWin(snap: SessionSnapshot): void {
    this.screen = 'win'
    this.root.hidden = false
    this.root.dataset.screen = 'win'
    this.root.className = 'ui ui-end'
    this.root.innerHTML = `
      <div class="panel compact">
        <h1>Victory</h1>
        <p class="lede">HP ${snap.hp}/${snap.maxHp} · ${snap.hits} hits · combo ${snap.maxCombo}</p>
        <p class="meta">Esc or Enter to Return</p>
        <div class="actions">
          <button type="button" data-action="menu">Return</button>
        </div>
      </div>
    `
    this.bindActions()
  }

  hide(): void {
    this.screen = 'hidden'
    this.listeningLane = null
    this.root.hidden = true
    this.root.dataset.screen = 'hidden'
    this.root.className = 'ui'
    this.root.innerHTML = ''
  }

  currentScreen(): OverlayScreen {
    return this.screen
  }

  private renderSettings(): void {
    this.root.hidden = false
    this.root.dataset.screen = 'settings'
    this.root.className = 'ui ui-settings'
    const difficulties = (Object.keys(DIFFICULTIES) as DifficultyId[])
      .map((id) => {
        const preset = DIFFICULTIES[id]
        const active = this.settings.difficulty === id ? 'active' : ''
        return `<button type="button" class="choice ${active}" data-difficulty="${id}">
          <strong>${preset.label}</strong>
          <span>${Math.round(preset.timingWindow * 1000)} ms window · HP ${preset.maxHp}</span>
        </button>`
      })
      .join('')
    const keys = LANES.map((lane) => {
      const listening = this.listeningLane === lane ? 'listening' : ''
      const label = this.listeningLane === lane ? 'Press a key' : keyLabel(this.settings.keys[lane])
      return `<button type="button" class="keybind ${listening}" data-lane="${lane}">
        <span>${lane}</span>
        <strong>${escapeHtml(label)}</strong>
      </button>`
    }).join('')

    this.root.innerHTML = `
      <div class="panel wide">
        <p class="eyebrow">settings</p>
        <h1>HALLWAY</h1>
        <section>
          <h2>Difficulty</h2>
          <div class="choices">${difficulties}</div>
        </section>
        <section>
          <h2>Latency offset</h2>
          <label class="slider">
            <input type="range" min="-250" max="250" step="1" value="${this.settings.offsetMs}" data-offset />
            <span data-offset-label>${formatOffset(this.settings.offsetMs)}</span>
          </label>
          <p class="hint">Positive values wait longer if the audio output is late.</p>
        </section>
        <section>
          <h2>Volume</h2>
          <label class="slider">
            <input type="range" min="0" max="100" step="1" value="${Math.round(this.settings.volume * 100)}" data-volume-slider />
            <span data-volume-label>${Math.round(this.settings.volume * 100)}%</span>
          </label>
        </section>
        <section>
          <h2>Keys</h2>
          <div class="keys">${keys}</div>
          <button type="button" class="ghost small" data-action="reset-keys">Reset D F J K</button>
        </section>
        <div class="actions">
          <button type="button" data-action="close-settings">Back</button>
        </div>
      </div>
    `
    this.bindActions()
    this.bindSettingsInputs()
  }

  private bindActions(): void {
    this.root.querySelector('[data-action="play-demo"]')?.addEventListener('click', () => this.handlers.playDemo())
    this.root.querySelector('[data-action="pick-file"]')?.addEventListener('click', () => this.handlers.pickFile())
    this.root.querySelector('[data-action="settings"]')?.addEventListener('click', () => this.handlers.openSettings())
    this.root.querySelector('[data-action="close-settings"]')?.addEventListener('click', () => this.handlers.closeSettings())
    this.root.querySelector('[data-action="start"]')?.addEventListener('click', () => this.handlers.startPlay())
    this.root.querySelector('[data-action="menu"]')?.addEventListener('click', () => this.handlers.backToMenu())
    this.root.querySelector('[data-action="restart"]')?.addEventListener('click', () => this.handlers.restart())
    this.root.querySelector('[data-action="reset-keys"]')?.addEventListener('click', () => {
      this.settings = {
        ...this.settings,
        keys: { D: 'd', F: 'f', J: 'j', K: 'k' },
      }
      this.listeningLane = null
      this.handlers.settingsChanged(this.settings)
      this.renderSettings()
    })
    this.root.querySelector('[data-dropzone]')?.addEventListener('click', () => this.handlers.pickFile())
    for (const button of this.root.querySelectorAll<HTMLButtonElement>('[data-difficulty]')) {
      button.addEventListener('click', () => {
        const difficulty = button.dataset.difficulty
        if (difficulty !== 'easy' && difficulty !== 'normal' && difficulty !== 'hard') return
        this.settings = { ...this.settings, difficulty }
        this.handlers.settingsChanged(this.settings)
        this.renderSettings()
      })
    }
    for (const button of this.root.querySelectorAll<HTMLButtonElement>('[data-lane]')) {
      button.addEventListener('click', () => {
        const lane = button.dataset.lane
        if (lane !== 'D' && lane !== 'F' && lane !== 'J' && lane !== 'K') return
        this.listeningLane = lane
        this.renderSettings()
      })
    }
  }

  private bindSettingsInputs(): void {
    const offset = this.root.querySelector<HTMLInputElement>('[data-offset]')
    const volume = this.root.querySelector<HTMLInputElement>('[data-volume-slider]')
    offset?.addEventListener('input', () => {
      this.settings = { ...this.settings, offsetMs: Number(offset.value) }
      const label = this.root.querySelector('[data-offset-label]')
      if (label) label.textContent = formatOffset(this.settings.offsetMs)
      this.handlers.settingsChanged(this.settings)
    })
    volume?.addEventListener('input', () => {
      this.settings = { ...this.settings, volume: Number(volume.value) / 100 }
      const label = this.root.querySelector('[data-volume-label]')
      if (label) label.textContent = `${Math.round(this.settings.volume * 100)}%`
      this.handlers.settingsChanged(this.settings)
    })
  }

  private bindDropTarget(target: Window | HTMLElement): void {
    target.addEventListener('dragenter', (event) => this.onDrag(event, true))
    target.addEventListener('dragover', (event) => this.onDrag(event, true))
    target.addEventListener('dragleave', (event) => this.onDragLeave(event))
    target.addEventListener('drop', (event) => this.onDrop(event))
  }

  private onDrag(event: Event, active: boolean): void {
    if (this.screen !== 'menu' && this.screen !== 'ready') return
    event.preventDefault()
    this.root.classList.toggle('drop-active', active)
  }

  private onDragLeave(event: Event): void {
    if (!(event instanceof DragEvent)) return
    if (event.target !== this.root && event.target !== document.body) return
    this.root.classList.remove('drop-active')
  }

  private onDrop(event: Event): void {
    if (!(event instanceof DragEvent)) return
    if (this.screen !== 'menu' && this.screen !== 'ready') return
    event.preventDefault()
    this.root.classList.remove('drop-active')
    const file = event.dataTransfer?.files[0]
    if (file) this.handlers.dropFile(file)
  }

  private onKeyDown(event: KeyboardEvent): void {
    if (this.screen !== 'settings' || !this.listeningLane) return
    event.preventDefault()
    event.stopPropagation()
    if (event.key === 'Escape') {
      this.listeningLane = null
      this.renderSettings()
      return
    }
    const next = remapKey(this.settings, this.listeningLane, event.key)
    if (!next) return
    this.settings = next
    this.listeningLane = null
    this.handlers.settingsChanged(this.settings)
    this.renderSettings()
  }
}

function formatLength(seconds: number): string {
  const safe = Math.max(0, seconds)
  const mins = Math.floor(safe / 60)
  const secs = safe - mins * 60
  if (mins === 0) return `${secs.toFixed(2)}s`
  return `${mins}:${secs.toFixed(2).padStart(5, '0')}`
}

function formatOffset(offsetMs: number): string {
  if (offsetMs === 0) return '0 ms'
  return `${offsetMs > 0 ? '+' : ''}${offsetMs} ms`
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}
