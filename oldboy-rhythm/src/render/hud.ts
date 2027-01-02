/** Play HUD: health, combo, and song progress. */

import type { SessionSnapshot } from '../game/session.ts'

export function drawHud(
  ctx: CanvasRenderingContext2D,
  snap: SessionSnapshot,
  viewWidth: number,
  viewHeight: number,
): void {
  const pad = 28
  const barW = Math.min(280, viewWidth - pad * 2)
  const barH = 12
  const x = pad
  const y = 28

  ctx.fillStyle = '#333'
  ctx.fillRect(x, y, barW, barH)
  ctx.fillStyle = '#fff'
  ctx.fillRect(x, y, barW * (snap.hp / Math.max(1, snap.maxHp)), barH)

  ctx.textAlign = 'left'
  ctx.textBaseline = 'alphabetic'
  ctx.fillStyle = '#eee'
  ctx.font = '14px ui-sans-serif, system-ui, sans-serif'
  ctx.fillText(`HP ${snap.hp}/${snap.maxHp}`, x, y + 28)
  ctx.fillText(`Combo ${snap.combo}`, x, y + 48)

  ctx.textAlign = 'right'
  ctx.fillText(`${Math.round(snap.progress * 100)}%`, viewWidth - pad, y + 8)
  ctx.fillText(`${snap.hits} hit  ${snap.misses + snap.wrongs} miss`, viewWidth - pad, y + 28)

  const progW = viewWidth - pad * 2
  ctx.fillStyle = '#333'
  ctx.fillRect(pad, viewHeight - 18, progW, 6)
  ctx.fillStyle = '#fff'
  ctx.fillRect(pad, viewHeight - 18, progW * snap.progress, 6)
  ctx.textAlign = 'center'
}
