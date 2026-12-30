import { drawStatus } from './osStatus'
import { createPlotter, boxBetween, ease, blend } from './plotter'
import {
  QUICK_DURATION,
  GRID_OPEN,
  REVEAL_AT,
  DOCK_START,
  DOCK_END,
  branchAt,
  swingAngle
} from './swing'

const targets = [
  '.draft',
  '[data-game-table]',
  '.volumes',
  '.research .printPlate'
]
const bounds = node => {
  const { left: x, top: y, width: w, height: h } = node.getBoundingClientRect()
  return { x, y, w, h }
}

function linkage(angle) {
  const rods = new Path2D()
  const pivots = new Path2D()
  for (let k = 0; k < 6; k++) {
    const base = (k * Math.PI) / 3
    const x = 0.5 * Math.cos(base),
      y = 0.5 * Math.sin(base)
    rods.moveTo(x, y)
    rods.lineTo(x + Math.cos(base + angle), y + Math.sin(base + angle))
    pivots.rect(x - 0.025, y - 0.025, 0.05, 0.05)
  }
  return { rods, pivots }
}

function flatGrid(
  pen,
  frame,
  initialPitch,
  finalPitch,
  base,
  end,
  dock,
  palette
) {
  const { x, y, w, h } = frame
  pen.fillStyle = palette.ground
  pen.fillRect(x, y, w, h)
  pen.lineWidth = 1
  pen.strokeStyle = palette.dim
  pen.beginPath()
  // Anchor the nearest original grid intersection to the plate's corner.
  // Keep the same intersection while the cell size changes on wide screens.
  const pitch = blend(initialPitch, finalPitch || initialPitch, dock)
  const offset = (v, step = pitch) => v - Math.round(v / step) * step
  const ox = end.x - (1 - dock) * offset(end.x - base.x, initialPitch)
  const oy = end.y - (1 - dock) * offset(end.y - base.y, initialPitch)
  for (let a = x + offset(ox - x) - pitch; a < x + w + pitch; a += pitch) {
    pen.moveTo(Math.round(a) + 0.5, y)
    pen.lineTo(Math.round(a) + 0.5, y + h)
  }
  for (let b = y + offset(oy - y) - pitch; b < y + h; b += pitch) {
    pen.moveTo(x, Math.round(b) + 0.5)
    pen.lineTo(x + w, Math.round(b) + 0.5)
  }
  pen.stroke()
}

function paint(
  pen,
  plotter,
  slot,
  ms,
  start,
  base,
  finalPitch,
  end,
  ring,
  dockStart,
  en,
  ready
) {
  const { palette, pathsFor, drawProjection, calibration, dial, osLogo } =
    plotter
  const { w, h } = base
  const small = w <= 650
  const pitch = Math.max(15, w * 0.032)
  const t = 0.6 * Math.min(ms / GRID_OPEN, 1)
  const spread = ease(0.018, 0.47, t)
  const dock = ease(dockStart, DOCK_END, ms)
  const plane = boxBetween(start, base, spread)
  const frame = boxBetween(plane, end, dock)
  const midX = w * (small ? 0.5 : slot === 3 ? 0.29 : 0.71)
  const midY = h * (small ? 0.433 : 0.49)
  const whole = { x: 0, y: 0, w, h }

  if (t < 0.5) {
    pen.fillStyle = 'rgba(15,11,33,' + 0.42 * spread + ')'
    pen.fillRect(base.x, base.y, w, h)
  }
  pen.save()
  pen.beginPath()
  pen.rect(frame.x, frame.y, frame.w, frame.h)
  pen.clip()
  if (t < 0.6) {
    pen.save()
    pen.translate(base.x, base.y)
    drawProjection(
      {
        w,
        h,
        whole,
        top: 0,
        end: whole,
        small,
        midX,
        midY,
        palette,
        pitch,
        boot: false
      },
      { ...plane, x: plane.x - base.x, y: plane.y - base.y },
      t
    )
    pen.restore()
  } else flatGrid(pen, frame, pitch, finalPitch, base, end, dock, palette)

  // The grid lands on the felt, excluding the game list. Centre the
  // mechanism on the printed dial, which moves above the copy on phones.
  const hub = ring ?? end
  const cx = blend(plane.x + (plane.w * midX) / w, hub.x + hub.w / 2, dock)
  const cy = blend(plane.y + (plane.h * midY) / h, hub.y + hub.h / 2, dock)
  const r0 = Math.min(
    plane.w * (small ? 0.33 : 0.21),
    plane.h * (small ? 0.265 : 0.345)
  )
  const r1 = ring
    ? Math.min(ring.w, ring.h) / 2
    : Math.min(end.w * 0.32, end.h * 0.35, r0)
  const radius = blend(r0, r1, dock)
  const angle = swingAngle(ms)
  const paths = pathsFor(branchAt(angle))
  dial(
    cx,
    cy,
    radius,
    paths,
    1,
    Math.PI / 2 - angle,
    small ? 0.92 : 1.1,
    linkage(angle)
  )
  // Hold the text still until the grid starts to contract.
  const labelAlpha =
    ease(82, 124, ms) * (1 - ease(DOCK_START, DOCK_START + 56, ms))
  if (labelAlpha > 0) {
    pen.save()
    // Keep the status block within the visible height on ultrawide displays.
    const labelWidth = small ? w : Math.min(w, h * 2.7)
    const inset = slot === 3 ? w - labelWidth : 0
    pen.translate(base.x + inset, base.y)
    drawStatus(
      pen,
      osLogo,
      {
        w: labelWidth,
        whole,
        palette,
        top: 0,
        small,
        midX: midX - inset,
        midY
      },
      { en, slot, alpha: labelAlpha, radius: r0, ready }
    )
    pen.restore()
  }
  pen.restore()
  calibration(frame, palette, t + 0.4 * ease(DOCK_START, QUICK_DURATION, ms))
}

// The book is a real Next.js page. A single, non-interactive drawing surface
// survives the route change so the mechanism never turns into a still image.
export function playQuick(
  layer,
  source,
  slot,
  mountain,
  lang,
  visit,
  complete
) {
  const screen = document.createElement('canvas')
  const pen = screen.getContext('2d')
  if (!pen || !source) {
    complete()
    return () => {}
  }
  const start = bounds(source.querySelector('.target') || source)
  const base = bounds(layer)
  const book = slot === 3
  const root = document.documentElement
  const plotter = createPlotter(pen, slot, mountain)
  const width = root.clientWidth,
    height = innerHeight
  const scale = Math.min(
    devicePixelRatio || 1,
    2,
    Math.sqrt(3500000 / (width * height))
  )
  screen.width = Math.round(width * scale)
  screen.height = Math.round(height * scale)
  // A module can add a scrollbar. Keep canvas CSS pixels in viewport
  // coordinates so that the final frame still matches getBoundingClientRect.
  screen.style.width = width + 'px'
  screen.style.height = height + 'px'
  screen.className = 'transformLayer quick-projection'
  screen.setAttribute('aria-hidden', 'true')
  pen.setTransform(screen.width / width, 0, 0, screen.height / height, 0, 0)
  document.body.appendChild(screen)

  let frame = 0,
    switched = false,
    closed = false
  let target,
    gameDial,
    finalPitch,
    dockStart = DOCK_START
  const began = performance.now()
  const listeners = new AbortController()
  const dispose = () => {
    if (closed) return
    closed = true
    listeners.abort()
    cancelAnimationFrame(frame)
    screen.remove()
    if (book) {
      delete root.dataset.openBook
      root.style.removeProperty('--rei-copy')
    }
  }
  function finish() {
    if (closed) return
    dispose()
    complete()
  }
  function turn() {
    switched = true
    // Lay out the destination behind the full-size projection. Its narrower
    // frame must not replace the original bounds halfway through the turn.
    if (book) root.dataset.openBook = ''
    visit()
  }
  function tick(now) {
    const ms = Math.max(0, now - began)
    try {
      if (!switched && ms >= REVEAL_AT) turn()
      if (closed) return
      if (ms >= QUICK_DURATION) return finish()
      // If a cold route arrives too late for a smooth move, fade in place.
      if (switched && !target && ms <= DOCK_END - 170) {
        target = document.querySelector('#rei-studio ' + targets[slot])
        if (slot === 0 && target)
          finalPitch = parseFloat(getComputedStyle(target).backgroundSize)
        if (slot === 1) gameDial = target?.querySelector('[data-game-dial]')
        if (target) dockStart = Math.max(DOCK_START, ms)
      }
      if (target && !target.isConnected) return finish()
      const end = target ? bounds(target) : base
      pen.clearRect(0, 0, width, height)
      paint(
        pen,
        plotter,
        slot,
        ms,
        start,
        base,
        finalPitch,
        end,
        gameDial ? bounds(gameDial) : null,
        dockStart,
        lang === 'en',
        !!target
      )
      screen.style.opacity = String(1 - ease(DOCK_END, QUICK_DURATION, ms))
      if (book && switched && ms >= DOCK_END) root.dataset.openBook = 'ink'
      if (book && switched)
        root.style.setProperty(
          '--rei-copy',
          String(ease(DOCK_START, DOCK_END, ms))
        )
      frame = requestAnimationFrame(tick)
    } catch {
      finish()
    }
  }
  const options = { signal: listeners.signal }
  window.addEventListener('resize', finish, options)
  window.addEventListener('pagehide', dispose, options)
  window.addEventListener('popstate', dispose, options)
  document.addEventListener('visibilitychange', finish, options)
  window.addEventListener(
    'pointerdown',
    () => {
      if (switched) finish()
    },
    options
  )
  window.addEventListener(
    'keydown',
    event => {
      if (!switched) return
      // Leave Escape to the active page's own handler.
      if (event.key === 'Escape') dispose()
      else finish()
    },
    options
  )
  tick(began)
  return () => {
    if (!book || !switched || !document.querySelector('.research .printPlate'))
      dispose()
  }
}
