// The 250-frame diagnostic is reserved for the first visit to the studio.
import { drawStatus } from './osStatus'
import { decodeReel } from './reel'
import { createPlotter, unit, ease, boxBetween } from './plotter'
const { round } = Math
function surface(w, h) {
  const node = document.createElement('canvas')
  node.width = w
  node.height = h
  return node
}
export function project(canvas, bytes, language, origin, mountain) {
  const pen = canvas.getContext('2d')
  if (!pen) throw new Error('No canvas')
  const bridge = canvas
  const { palette, pathsFor, calibration, drawProjection, dial, osLogo } =
    createPlotter(pen, 0, mountain)
  const en = language === 'en'
  const reels = decodeReel(bytes)
  const cache = []
  const cycle = 1860,
    tail = 500,
    duration = cycle + tail
  function measure() {
    const bounds = canvas.getBoundingClientRect()
    const { width: w, height: h } = bounds
    const top = 0,
      whole = { x: 0, y: 0, w, h }
    const start = {
      x: w * origin.x,
      y: h * origin.y,
      w: w * origin.w,
      h: h * origin.h
    }
    const scale = Math.min(2, devicePixelRatio || 1)
    bridge.width = round(w * scale)
    bridge.height = round(h * scale)
    pen.setTransform(scale, 0, 0, scale, 0, 0)
    const small = w <= 650
    // The OS glyph stays fixed while the destination is being mounted.
    const midX = small ? w * 0.5 : w * 0.72
    const midY = small ? h * 0.433 : h * 0.5
    return {
      start,
      whole,
      end: whole,
      w,
      h,
      top,
      palette,
      pitch: Math.max(15, w * 0.032),
      boot: true,
      small,
      midX,
      midY
    }
  }
  function vectorDisplay(scene, n, alpha) {
    const { w, whole, midX, midY, small } = scene
    const r = small
      ? Math.min(w * 0.36, whole.h * 0.265)
      : Math.min(w * 0.209, whole.h * 0.35)
    const stroke = small ? Math.max(0.82, Math.min(1.18, w / 415)) : 1.07
    const paths = cache[n] ?? (cache[n] = pathsFor(reels[n]))
    return dial(
      midX,
      midY,
      r,
      paths,
      alpha,
      (n * 2 * Math.PI) / 250 - Math.PI / 2,
      stroke
    )
  }
  function drawSystem(scene, n, alpha, departure) {
    const textAlpha = alpha * (1 - ease(0.01, 0.216, departure))
    pen.save()
    pen.globalAlpha = textAlpha * 0.36
    pen.fillStyle = palette.ground
    pen.fillRect(0, scene.top, scene.w, scene.whole.h)
    pen.restore()
    const radius = vectorDisplay(scene, n, alpha)
    drawStatus(pen, osLogo, scene, { en, n, radius, alpha: textAlpha })
  }
  function showMoment(scene, p) {
    const ms = duration * p
    const departure = unit((ms - cycle) / tail)
    const t = 0.6 * (1 - departure)
    const n = Math.min(249, Math.floor(unit(ms / cycle) * 250))
    const strength = 1 - ease(0.02, 0.23, departure)
    const { start, whole, w, h, top, palette } = scene
    const spread = ease(0.018, 0.47, t)
    const frame = boxBetween(start, whole, spread)

    pen.clearRect(0, 0, w, h)
    if (t < 0.5) {
      pen.fillStyle = 'rgba(15,11,33,' + 0.42 * spread + ')'
      pen.fillRect(0, top, w, h - top)
    }
    pen.save()
    pen.globalAlpha = ease(0, 0.06, t)
    pen.beginPath()
    pen.rect(frame.x, frame.y, frame.w, frame.h)
    pen.clip()
    if (t === 0.6 && scene.grid) pen.drawImage(scene.grid, 0, 0, w, h)
    else {
      drawProjection(scene, frame, t)
      if (t === 0.6) {
        scene.grid = surface(bridge.width, bridge.height)
        scene.grid.getContext('2d').drawImage(bridge, 0, 0)
      }
    }
    if (strength > 0) drawSystem(scene, n, strength, departure)
    pen.restore()
    calibration(frame, palette, t)
  }
  let scene = measure(),
    lastProgress = 0
  return {
    duration,
    resize() {
      scene = measure()
      showMoment(scene, lastProgress)
    },
    paint(p) {
      lastProgress = p
      showMoment(scene, p)
    }
  }
}
