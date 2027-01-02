/** Procedural stick-figure drawing. */

import type { StickPose } from './pose.ts'

const THIGH = 26
const SHIN = 26
const TORSO = 34
const UPPER = 18
const FORE = 16
const HIP_HEIGHT = 54

export interface StickDraw {
  x: number
  floorY: number
  pose: StickPose
  facing: 1 | -1
  scale?: number
  color?: string
  lineWidth?: number
  alpha?: number
}

export function drawStickFigure(ctx: CanvasRenderingContext2D, draw: StickDraw): void {
  const scale = draw.scale ?? 1
  const color = draw.color ?? '#fff'
  ctx.save()
  ctx.globalAlpha = draw.alpha ?? 1
  ctx.translate(draw.x, draw.floorY)
  ctx.scale(draw.facing * scale, scale)
  ctx.strokeStyle = color
  ctx.fillStyle = color
  ctx.lineWidth = (draw.lineWidth ?? 3.4) / Math.max(0.8, scale)
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'

  const hipX = 0
  const hipY = -HIP_HEIGHT + draw.pose.crouch
  const neckX = hipX + Math.sin(draw.pose.torso) * TORSO
  const neckY = hipY - Math.cos(draw.pose.torso) * TORSO
  const headX = neckX + Math.sin(draw.pose.torso + draw.pose.head) * 12
  const headY = neckY - Math.cos(draw.pose.torso + draw.pose.head) * 12

  drawLimb(ctx, hipX, hipY, draw.pose.lHip, draw.pose.lKnee, THIGH, SHIN)
  drawLimb(ctx, hipX, hipY, draw.pose.rHip, draw.pose.rKnee, THIGH, SHIN)

  ctx.beginPath()
  ctx.moveTo(hipX, hipY)
  ctx.lineTo(neckX, neckY)
  ctx.stroke()

  ctx.beginPath()
  ctx.arc(headX, headY - 8, 8.5, 0, Math.PI * 2)
  ctx.stroke()

  const shoulderX = neckX
  const shoulderY = neckY + 4
  drawLimb(ctx, shoulderX, shoulderY, draw.pose.lShoulder, draw.pose.lElbow, UPPER, FORE)
  drawLimb(ctx, shoulderX, shoulderY, draw.pose.rShoulder, draw.pose.rElbow, UPPER, FORE)

  ctx.restore()
}

export function figureHeadY(floorY: number, pose: StickPose, scale = 1): number {
  const hipY = -HIP_HEIGHT + pose.crouch
  const neckY = hipY - Math.cos(pose.torso) * TORSO
  const headY = neckY - Math.cos(pose.torso + pose.head) * 12
  return floorY + (headY - 20) * scale
}

function drawLimb(
  ctx: CanvasRenderingContext2D,
  originX: number,
  originY: number,
  joint: number,
  bend: number,
  upper: number,
  lower: number,
): void {
  const midX = originX + Math.sin(joint) * upper
  const midY = originY + Math.cos(joint) * upper
  const endX = midX + Math.sin(joint + bend) * lower
  const endY = midY + Math.cos(joint + bend) * lower
  ctx.beginPath()
  ctx.moveTo(originX, originY)
  ctx.lineTo(midX, midY)
  ctx.lineTo(endX, endY)
  ctx.stroke()
}
