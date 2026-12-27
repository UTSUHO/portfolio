// Canvas primitives common to the boot diagnostic and the short module transition.
import { stamp } from '../_shared/wordmark'
import { drawFixedRings, drawFrame } from './reel'
const stars = [
  [12, 32],
  [24, 23],
  [41, 17],
  [20, 60],
  [34, 43],
  [50, 26],
  [84, 13],
  [122, 32],
  [151, 18],
  [165, 42],
  [142, 49],
  [116, 22],
  [134, 9],
  [160, 62],
  [11, 49],
  [131, 57],
  [172, 29]
]
const { round, sin, cos } = Math
const paletteFor = [
  ['#88ebdb', '#203444', '#111d30'],
  ['#ffd075', '#3d3237', '#251e2b'],
  ['#ffc0a8', '#393046', '#201d32'],
  ['#abe4ff', '#264459', '#142434']
]

export const unit = x => Math.max(0, Math.min(1, x))
export const blend = (a, b, u) => a + (b - a) * u
export function ease(a, b, t) {
  const u = Math.min(1, Math.max(0, (t - a) / (b - a)))
  return u * u * (3 - 2 * u)
}
export function boxBetween(a, b, p) {
  return {
    x: blend(a.x, b.x, p),
    y: blend(a.y, b.y, p),
    w: blend(a.w, b.w, p),
    h: blend(a.h, b.h, p)
  }
}

export function createPlotter(pen, slot, mountain) {
  const ridge =
    mountain ||
    Array.from(
      { length: 184 },
      (_, i) => 74 - 47 * Math.exp(-(((i - 112) / 30) ** 2))
    )
  const book = slot === 3
  const [line, dim, ground] = paletteFor[slot]
  const palette = { line, dim, ground, paper: '#f3efdf' }
  const fixedNodes = new Path2D()
  drawFixedRings(fixedNodes)
  function pathsFor(branch) {
    const paths = {
      links: new Path2D(),
      hubs: new Path2D(),
      outer: new Path2D(),
      inside: new Path2D()
    }
    drawFrame(branch, paths)
    return paths
  }
  function calibration(frame, palette, t) {
    const { x, y, w, h } = frame
    const leg = Math.min(w * 0.14, h * 0.14, 22)
    pen.save()
    pen.globalAlpha = 1 - ease(0.78, 1, t)
    pen.strokeStyle = palette.line
    pen.lineWidth = 1
    pen.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1)
    pen.lineWidth = 3
    pen.beginPath()
    for (const sx of [-1, 1])
      for (const sy of [-1, 1]) {
        const u = sx === 1 ? x + 2 : x + w - 2,
          v = sy === 1 ? y + 2 : y + h - 2
        pen.moveTo(u + leg * sx, v)
        pen.lineTo(u, v)
        pen.lineTo(u, v + leg * sy)
      }
    pen.stroke()
    pen.restore()
  }
  function drawProjection(scene, plane, t) {
    const { end, w, h, top, palette, pitch, whole } = scene
    const tilt = ease(0.2, 0.59, t),
      blueprint = ease(0.37, 0.6, t)
    const { x, y, w: width, h: height } = plane
    const dx = pitch / w,
      dy = pitch / whole.h
    const baseX = (end.x % pitch) / w,
      baseY = ((end.y - top) % pitch) / whole.h
    const nodes = Math.ceil(1 / dx),
      rows = Math.ceil(1 / dy)
    function vertex(u, v) {
      let a, b
      if (slot === 0) {
        const d = v / (2.6 - 1.6 * v)
        const foot = 0.56 + (u - 0.56) * 0.58
        const at = Math.max(5, Math.min(178, round(foot * 183)))
        const mountain = (91 - ridge[at]) / 156
        a = 0.56 + (u - 0.56) * (0.58 + 1.18 * d)
        b = 0.59 + 0.46 * d - mountain * Math.pow(Math.max(0, 1 - 2.9 * v), 2)
      } else if (slot === 1) {
        a = 0.5 + (u - 0.5) * (0.72 + 0.34 * v)
        b = 0.04 + v * 0.92
      } else if (book) {
        a = 0.5 + (u - 0.5) * (0.87 + 0.13 * v) + 0.11 * (v - 0.5)
        b = 0.08 + 0.83 * v + 0.09 * (1 - Math.min(1, Math.abs(2 * u - 1)))
      } else {
        a = 0.5 + (u - 0.5) * (0.95 - 0.14 * v)
        b = 0.08 + 0.8 * v
      }
      return [x + width * blend(a, u, tilt), y + height * blend(b, v, tilt)]
    }
    pen.fillStyle = palette.ground
    pen.fillRect(x, y, width, height)
    if (slot === 0 && tilt < 1) {
      pen.save()
      pen.globalAlpha = 1 - ease(0.26, 0.6, t)
      const night = pen.createLinearGradient(0, y, 0, y + height * 0.6)
      if (scene.boot) {
        night.addColorStop(0, '#10182e')
        night.addColorStop(1, '#164053')
      } else {
        night.addColorStop(0, '#160935')
        night.addColorStop(0.67, '#571675')
        night.addColorStop(1, '#d341ab')
      }
      pen.fillStyle = night
      pen.fillRect(x, y, width, height * 0.61)
      for (const [a, b] of stars) {
        pen.fillStyle = '#ffcbea'
        pen.fillRect(x + (width * a) / 184, y + (height * b) / 156, 2, 2)
      }
      const cx = x + width * 0.428,
        cy = y + height * (0.294 + 0.36 * ease(0.1, 0.55, t))
      const r = Math.min(height * 0.221, width * 0.21)
      const disk = pen.createLinearGradient(0, cy - r, 0, cy + r)
      disk.addColorStop(0, '#f4ccff')
      disk.addColorStop(0.45, '#c668ff')
      disk.addColorStop(1, '#ff52ba')
      pen.fillStyle = disk
      for (let k = -34; !scene.boot && k < 34; k++) {
        const s = k + 1
        if (
          (s >= -11 && s < -9) ||
          (s >= -5 && s < -2) ||
          (s >= 2 && s < 5) ||
          (s >= 9 && s < 13) ||
          (s >= 17 && s < 22) ||
          s >= 26
        )
          continue
        const length = r * Math.sqrt(1 - Math.pow((k + 0.5) / 34, 2))
        pen.fillRect(
          round(cx - length),
          round(cy + (k * r) / 34),
          Math.ceil(2 * length),
          Math.ceil(r / 34) + 0.5
        )
      }
      pen.restore()
      pen.beginPath()
      pen.moveTo(x, y + height)
      for (let c = -nodes * 2; c <= nodes * 4; c++)
        pen.lineTo(...vertex(baseX + (c * dx) / 2, 0))
      pen.lineTo(x + width, y + height)
      pen.closePath()
      pen.fillStyle = palette.ground
      pen.fill()
    }
    const lines = new Path2D()
    const first = Math.ceil((-0.55 - baseX) / dx),
      last = Math.ceil((1.6 - baseX) / dx)
    for (let c = first; c <= last; c++) {
      const u = baseX + c * dx
      for (let j = 0; j <= rows; j++) {
        const v = j * dy + baseY * tilt
        const pt = vertex(u, v)
        if (j) lines.lineTo(...pt)
        else lines.moveTo(...pt)
      }
    }
    for (let j = 0; j <= rows; j++) {
      const v = j * dy + baseY * tilt
      for (let c = first * 2; c <= last * 2; c++) {
        const pt = vertex(baseX + (c * dx) / 2, v)
        if (c === first * 2) lines.moveTo(...pt)
        else lines.lineTo(...pt)
      }
    }
    pen.save()
    pen.lineJoin = 'round'
    pen.lineWidth = 1
    pen.strokeStyle = palette.dim
    pen.stroke(lines)
    pen.globalAlpha = (0.78 - 0.33 * tilt) * (1 - blueprint)
    pen.strokeStyle = palette.line
    pen.stroke(lines)
    if (slot === 0 && t < 0.49 && !scene.boot) {
      pen.globalAlpha = 1 - ease(0.11, 0.49, t)
      pen.strokeStyle = '#e796ff'
      pen.stroke(lines)
    }
    if (slot === 2 && tilt < 1) {
      pen.save()
      const s = Math.max(1, Math.floor(Math.min(width * 0.024, height * 0.048)))
      pen.globalAlpha = 0.97 * (1 - tilt)
      pen.translate(
        Math.round(x + width * 0.5 - 8 * s),
        Math.round(y + height * 0.49 - 7 * s)
      )
      pen.scale(s, s)
      pen.fillStyle = palette.line
      pen.fill(new Path2D('M0 0H2V2H4V4H12V2H14V0H16V12H14V14H2V12H0Z'))
      pen.fillStyle = palette.ground
      pen.fillRect(3, 7, 3, 2)
      pen.fillRect(10, 7, 3, 2)
      pen.fillRect(7, 10, 2, 1)
      pen.fillStyle = '#d45e42'
      pen.fillRect(3, 10, 2, 1)
      pen.fillRect(11, 10, 2, 1)
      pen.restore()
    }
    if (t > 0.32 && t < 0.84) {
      const m = ease(0.32, 0.6, t),
        settle = ease(0.6, 0.84, t)
      const u = blend(
        blend(w * 0.48, scene.midX, m),
        end.x + end.w * 0.5,
        settle
      )
      const v = blend(
        blend(top + whole.h * 0.48, scene.midY, m),
        end.y + end.h * 0.5,
        settle
      )
      pen.globalAlpha =
        ease(0.32, 0.4, t) * (1 - ease(0.75, 0.84, t)) * (0.75 - 0.54 * m)
      pen.strokeStyle = palette.line
      pen.setLineDash([8, 5, 2, 5])
      pen.lineWidth = 1
      pen.beginPath()
      pen.moveTo(scene.small ? 0 : w * 0.42 * m, v)
      pen.lineTo(w, v)
      pen.moveTo(u, top)
      pen.lineTo(u, h)
      pen.stroke()
      pen.setLineDash([])
      pen.strokeStyle = '#ff9269'
      pen.strokeRect(u - 6, v - 6, 12, 12)
    }
    pen.restore()
  }
  function dial(x, y, r, paths, alpha, marker, stroke, arm) {
    const { links, hubs, outer, inside } = paths
    const radius = r,
      scale = radius / 1.55
    const ink = palette.line,
      fire = '#ff8659',
      light = '#fff0cc'
    pen.save()
    pen.translate(x, y)
    pen.globalAlpha = alpha
    const haze = pen.createRadialGradient(0, 0, r * 0.02, 0, 0, r * 1.31)
    haze.addColorStop(0, ink + '10')
    haze.addColorStop(0.66, ink + '09')
    haze.addColorStop(1, ink + '00')
    pen.fillStyle = haze
    pen.fillRect(-1.4 * r, -1.4 * r, r * 2.8, r * 2.8)
    pen.lineWidth = 1
    pen.strokeStyle = ink
    for (let ring = 0; ring < 2; ring++) {
      pen.globalAlpha = alpha * (ring ? 0.61 : 0.28)
      pen.beginPath()
      for (let j = 0; j < 120; j++) {
        if ((j % 10 === 0 ? 1 : 0) !== ring) continue
        const angle = (j * Math.PI) / 60,
          u = cos(angle),
          v = sin(angle)
        const a = radius * 1.078,
          b = a + (ring ? 9 : j % 5 ? 3 : 6)
        pen.moveTo(u * a, v * a)
        pen.lineTo(u * b, v * b)
      }
      pen.stroke()
    }
    pen.globalAlpha = alpha
    pen.strokeStyle = fire
    pen.lineWidth = 3
    pen.beginPath()
    pen.arc(0, 0, radius * 1.105, marker - 0.14, marker)
    pen.stroke()
    pen.fillStyle = fire
    pen.fillRect(
      radius * 1.105 * cos(marker) - 2.5,
      radius * 1.105 * sin(marker) - 2.5,
      5,
      5
    )
    // Keep the hexagons horizontal in world space, including the five rotated copies.
    pen.save()
    pen.scale(scale, -scale)
    pen.lineJoin = 'round'
    const drawLines = (path, colour, width, a) => {
      pen.globalAlpha = alpha * a
      pen.strokeStyle = colour
      pen.lineWidth = (width * stroke) / scale
      pen.stroke(path)
    }
    drawLines(links, ink, 0.98, arm ? 0.46 : 0.65)
    drawLines(fixedNodes, ink, 1.17, arm ? 0.65 : 0.99)
    drawLines(outer, ink, 1.03, 0.83)
    drawLines(inside, light, 1.12, 0.93)
    drawLines(hubs, fire, 1.8, 1)
    if (arm) {
      drawLines(arm.rods, light, 1.65, 1)
      pen.globalAlpha = alpha
      pen.fillStyle = fire
      pen.fill(hubs)
      pen.fillStyle = ink
      pen.fill(arm.pivots)
    }
    pen.restore()
    pen.restore()
    return r
  }
  function osLogo(x, y, step, line) {
    x = round(x)
    y = round(y)
    Array.from('REI/OS').forEach((key, i) => {
      const map = stamp[key] || [1, 2, 2, 4, 8, 8, 16]
      pen.fillStyle = i === 3 ? '#ff8052' : i > 3 ? line : '#fff1cd'
      for (let j = 0; j < 7; j++)
        for (let k = 0; k < 5; k++)
          if (map[j] & (16 >> k)) {
            const left = (i * 6 + k) * step,
              top = j * step
            pen.fillRect(
              x + round(left),
              y + round(top),
              round(left + step) - round(left),
              round(top + step) - round(top)
            )
          }
    })
  }
  return { palette, pathsFor, calibration, drawProjection, dial, osLogo }
}
