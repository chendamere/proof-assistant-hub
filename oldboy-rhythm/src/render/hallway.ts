/** Black-and-white side-view corridor with parallax layers. */

export interface HallwayLayout {
  viewWidth: number
  viewHeight: number
  bandTop: number
  bandBottom: number
  ceilY: number
  floorY: number
}

export function hallwayLayout(viewWidth: number, viewHeight: number): HallwayLayout {
  const bandTop = Math.max(76, Math.round(viewHeight * 0.1))
  const bandBottom = Math.round(viewHeight * 0.9)
  const ceilY = bandTop + Math.round((bandBottom - bandTop) * 0.18)
  const floorY = bandTop + Math.round((bandBottom - bandTop) * 0.78)
  return { viewWidth, viewHeight, bandTop, bandBottom, ceilY, floorY }
}

export function drawHallway(
  ctx: CanvasRenderingContext2D,
  layout: HallwayLayout,
  cameraX: number,
): void {
  const { viewWidth, bandTop, bandBottom, ceilY, floorY } = layout
  const height = bandBottom - bandTop

  ctx.save()
  ctx.beginPath()
  ctx.rect(0, bandTop, viewWidth, height)
  ctx.clip()

  ctx.fillStyle = '#050505'
  ctx.fillRect(0, bandTop, viewWidth, height)

  drawBackWall(ctx, layout, cameraX * 0.28)
  drawWallMarks(ctx, layout, cameraX * 0.46)
  drawDoors(ctx, layout, cameraX * 0.7)
  drawCeiling(ctx, layout, cameraX * 0.92)
  drawFloor(ctx, layout, cameraX)

  ctx.strokeStyle = '#d8d8d8'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(0, ceilY)
  ctx.lineTo(viewWidth, ceilY)
  ctx.moveTo(0, floorY)
  ctx.lineTo(viewWidth, floorY)
  ctx.stroke()

  ctx.restore()
}

function drawBackWall(
  ctx: CanvasRenderingContext2D,
  layout: HallwayLayout,
  scroll: number,
): void {
  const { viewWidth, ceilY, floorY } = layout
  ctx.fillStyle = '#0c0c0c'
  ctx.fillRect(0, ceilY, viewWidth, floorY - ceilY)

  ctx.strokeStyle = '#2a2a2a'
  ctx.lineWidth = 1
  const spacing = 92
  const start = -((scroll % spacing) + spacing) % spacing
  for (let x = start; x < viewWidth + spacing; x += spacing) {
    ctx.beginPath()
    ctx.moveTo(x, ceilY)
    ctx.lineTo(x, floorY)
    ctx.stroke()
  }
}

function drawWallMarks(
  ctx: CanvasRenderingContext2D,
  layout: HallwayLayout,
  scroll: number,
): void {
  const { viewWidth, ceilY, floorY } = layout
  const spacing = 140
  const startIndex = Math.floor(scroll / spacing) - 1
  const endIndex = startIndex + Math.ceil(viewWidth / spacing) + 3
  ctx.strokeStyle = '#6a6a6a'
  ctx.lineWidth = 1.4
  for (let i = startIndex; i <= endIndex; i++) {
    const x = i * spacing - scroll + hash(i, 1) * 36
    const y = ceilY + 18 + hash(i, 2) * (floorY - ceilY - 48)
    const kind = Math.floor(hash(i, 3) * 3)
    ctx.beginPath()
    if (kind === 0) {
      ctx.moveTo(x, y)
      ctx.lineTo(x + 18, y + 7)
      ctx.lineTo(x + 10, y + 16)
    } else if (kind === 1) {
      ctx.moveTo(x, y)
      ctx.lineTo(x + 22, y - 4)
    } else {
      ctx.rect(x, y, 10, 14)
    }
    ctx.stroke()
  }
}

function drawDoors(
  ctx: CanvasRenderingContext2D,
  layout: HallwayLayout,
  scroll: number,
): void {
  const { viewWidth, ceilY, floorY } = layout
  const spacing = 210
  const doorW = 54
  const doorH = Math.min(118, floorY - ceilY - 18)
  const doorTop = floorY - doorH
  const startIndex = Math.floor(scroll / spacing) - 1
  const endIndex = startIndex + Math.ceil(viewWidth / spacing) + 3

  for (let i = startIndex; i <= endIndex; i++) {
    const x = i * spacing - scroll + 40
    if (x > viewWidth + 20 || x + doorW < -20) continue
    ctx.strokeStyle = '#cfcfcf'
    ctx.lineWidth = 2
    ctx.strokeRect(x, doorTop, doorW, doorH)
    ctx.strokeStyle = '#7a7a7a'
    ctx.lineWidth = 1
    ctx.strokeRect(x + 6, doorTop + 8, doorW - 12, doorH - 16)
    ctx.fillStyle = '#d0d0d0'
    ctx.beginPath()
    ctx.arc(x + doorW - 14, doorTop + doorH * 0.55, 2.2, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = '#4a4a4a'
    ctx.beginPath()
    ctx.moveTo(x - 16, ceilY + 10)
    ctx.lineTo(x + doorW + 16, ceilY + 10)
    ctx.stroke()
  }
}

function drawCeiling(
  ctx: CanvasRenderingContext2D,
  layout: HallwayLayout,
  scroll: number,
): void {
  const { viewWidth, bandTop, ceilY } = layout
  ctx.fillStyle = '#000'
  ctx.fillRect(0, bandTop, viewWidth, ceilY - bandTop)

  ctx.strokeStyle = '#3a3a3a'
  ctx.lineWidth = 1
  const spacing = 64
  const start = -((scroll % spacing) + spacing) % spacing
  for (let x = start; x < viewWidth + spacing; x += spacing) {
    ctx.beginPath()
    ctx.moveTo(x, bandTop)
    ctx.lineTo(x + 18, ceilY)
    ctx.stroke()
  }

  ctx.strokeStyle = '#8a8a8a'
  ctx.lineWidth = 1.5
  const lampGap = 180
  const lampStart = -((scroll % lampGap) + lampGap) % lampGap
  for (let x = lampStart; x < viewWidth + lampGap; x += lampGap) {
    ctx.beginPath()
    ctx.moveTo(x + 20, ceilY)
    ctx.lineTo(x + 20, ceilY + 10)
    ctx.stroke()
    ctx.strokeRect(x + 8, ceilY + 10, 24, 6)
  }
}

function drawFloor(
  ctx: CanvasRenderingContext2D,
  layout: HallwayLayout,
  scroll: number,
): void {
  const { viewWidth, bandBottom, floorY } = layout
  ctx.fillStyle = '#000'
  ctx.fillRect(0, floorY, viewWidth, bandBottom - floorY)

  ctx.strokeStyle = '#4e4e4e'
  ctx.lineWidth = 1
  const plank = 36
  const start = -((scroll % plank) + plank) % plank
  for (let x = start; x < viewWidth + plank; x += plank) {
    ctx.beginPath()
    ctx.moveTo(x, floorY)
    ctx.lineTo(x - 22, bandBottom)
    ctx.stroke()
  }

  ctx.strokeStyle = '#2c2c2c'
  ctx.beginPath()
  ctx.moveTo(0, floorY + 16)
  ctx.lineTo(viewWidth, floorY + 16)
  ctx.stroke()
}

function hash(index: number, salt: number): number {
  const n = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453
  return n - Math.floor(n)
}
