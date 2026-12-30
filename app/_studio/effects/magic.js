import { createTools } from './tools'

const { sin, cos, PI } = Math
const turn = 2 * PI
const brass = '#ffdf9e'
const constellation = [
  [-78, -24],
  [-51, -57],
  [-52, -75],
  [-15, -60],
  [24, -81],
  [41, -53],
  [72, -42]
]

// Highlights are keyed to stars in the 1787 × 880 vista, clear of the moon,
// castle silhouettes and hanging ornaments.
const stars = [
  [79, 325],
  [233, 152],
  [370, 399],
  [397, 45],
  [569, 225],
  [672, 277],
  [686, 365],
  [690, 234],
  [709, 59],
  [724, 159],
  [753, 29],
  [784, 127],
  [936, 259],
  [953, 104],
  [989, 50],
  [1068, 145],
  [1078, 112],
  [1088, 211],
  [1139, 55],
  [1210, 41],
  [1338, 76],
  [1408, 308],
  [1562, 182],
  [1701, 249],
  [1744, 66]
]

function candle({ halo, gleam }, time, x, y, scale = 1) {
  halo(x, y, (47 + sin(time * 4 + x) * 6) * scale, '#ffa32473')
  gleam(
    x,
    y + 3 * sin(time * 6 + y) * scale,
    (3 + sin(time * 3 + x) * 2) * scale,
    '#fff6c9'
  )
}

function makeSky(ctx, [, , width, height]) {
  const tools = createTools(ctx)
  const { gleam, line, halo } = tools
  return (time, reading) => {
    ctx.save()
    ctx.scale(width / 1787, height / 880)
    stars.forEach(([x, y], i) => {
      const strength = Math.max(0, sin(time * 1.6 + i * 39.6)) ** 8
      if (strength <= 0.04) return
      ctx.globalAlpha = strength
      gleam(x, y, 6 + 11 * strength, i % 2 ? '#ffcbf4' : '#d3fcff')
    })
    const phase = (time / 7 + 0.24) % 1
    if (phase < 0.23) {
      const progress = phase / 0.23
      const x = 1160 - progress * 620,
        y = 8 + progress * 360
      const streak = ctx.createLinearGradient(x, y, x + 248, y - 144)
      streak.addColorStop(0, '#fff7da')
      streak.addColorStop(1, '#ffbef300')
      ctx.globalAlpha = sin(progress * PI)
      line(
        [
          [x, y],
          [x + 248, y - 144]
        ],
        streak,
        7
      )
      gleam(x, y, 13, '#ffffff')
    }
    ctx.globalAlpha = 1
    if (reading) halo(529, 253, 262, '#ffe6cd57')
    candle(tools, time, 145, 824, 1.9)
    candle(tools, time, 186, 873, 1.2)
    ctx.restore()
  }
}

export function createMagic(ctx, backdrop, vistaRect) {
  const tools = createTools(ctx)
  const { line, ring, gleam, halo } = tools
  const moon = new Path2D('M6 -47A47 47 0 1 0 44 19A42 42 0 0 1 6 -47Z')
  const sky = makeSky(backdrop, vistaRect)

  function astrolabe(time) {
    const fade = 1 - (1 - Math.min(1, time * 2.5)) ** 3
    ctx.save()
    ctx.translate(319, 516)
    ctx.globalAlpha = fade
    ctx.save()
    ctx.beginPath()
    ctx.arc(0, 0, 109, 0, turn)
    ctx.clip()
    const dial = ctx.createRadialGradient(-18, -20, 0, 0, 0, 111)
    dial.addColorStop(0, '#6754ae')
    dial.addColorStop(0.56, '#2e2360')
    dial.addColorStop(1, '#100934')
    ctx.fillStyle = dial
    ctx.fillRect(-112, -112, 224, 224)
    for (let i = 0; i < 72; i++) {
      const radius = 17 + ((i * 37) % 88)
      const angle = i * 2.14 + time * 0.056
      ctx.globalAlpha = fade * (0.48 + 0.38 * sin(i * 7 + time * 3))
      ctx.fillStyle = i % 2 ? '#e3e7ff' : '#ffaee0'
      ctx.fillRect(radius * cos(angle), radius * sin(angle), 3, 3)
    }
    ctx.globalAlpha = fade
    ctx.save()
    ctx.rotate(time * 0.151 - 0.6)
    ring(0, 0, 86, 86, '#9e79c688')
    ring(0, 0, 95, 95, '#f0c981')
    for (let i = 0; i < 24; i++) {
      const x = cos((i * PI) / 12),
        y = sin((i * PI) / 12)
      const inner = i % 3 ? 89 : 83
      line(
        [
          [95 * x, 95 * y],
          [inner * x, inner * y]
        ],
        brass
      )
    }
    line(constellation, '#ffe3a580', 1.8)
    constellation.forEach(([x, y], i) => gleam(x, y, i % 2 ? 4 : 6, brass))
    ctx.restore()

    ctx.save()
    ctx.rotate(-0.47)
    ring(0, 0, 84, 37, '#fcd590')
    const orbit = time * 0.9 + 0.52
    const x = 84 * cos(orbit),
      y = 37 * sin(orbit)
    halo(x, y, 17, '#8bedffb8')
    gleam(x, y, 8, '#e4ffff')
    ctx.restore()

    ctx.save()
    ctx.translate(0, 5 * sin(time * 1.6) + 15 * (1 - fade))
    ctx.rotate(0.18 * sin(time * 0.74))
    halo(0, 0, 66, '#ffdfa862')
    ctx.shadowColor = '#ffbd7c'
    ctx.shadowBlur = 6
    ctx.fillStyle = '#ffedbe'
    ctx.fill(moon)
    ctx.shadowBlur = 0
    gleam(20, -15, 12 + 3 * sin(time * 2.3), '#fffade')
    ctx.restore()
    ctx.restore()

    ring(0, 0, 112, 112, '#ffe4a4', 2.5)
    for (let i = 0; i < 14; i++) {
      const progress = (time * 0.29 + i * 0.173) % 1
      ctx.globalAlpha = fade * sin(PI * progress)
      gleam(
        105 * sin(i * 2.32 + progress * 0.4),
        27 - 225 * progress,
        3 + (i % 5),
        '#fff1cb'
      )
    }
    ctx.restore()
  }

  function chess(time) {
    ctx.save()
    ctx.translate(840, 633)
    ctx.save()
    ctx.scale(1, 0.36)
    ctx.shadowColor = '#bf69ff'
    ctx.shadowBlur = 7
    ring(0, 0, 100, 100, '#ffe9a3', 3)
    ring(0, 0, 83, 83, '#ed9eff', 4)
    const star = []
    for (let i = 0; i <= 8; i++) {
      const angle = (turn * i * 3) / 8 + time * 0.68
      star.push([cos(angle) * 80, sin(angle) * 80])
      gleam(cos(angle) * 92, sin(angle) * 92, 8, '#ffeabc')
    }
    line(star, '#ffbafd', 3.5)
    ctx.restore()
    for (let i = 0; i < 20; i++) {
      const progress = (i * 0.39 + time * 0.42) % 1
      ctx.globalAlpha = sin(progress * PI)
      gleam(89 * sin(i * 2.87), -122 * progress, 6, '#ffedff')
    }
    ctx.restore()
  }

  return function draw({ time, hoverTime, active, enabled, still }) {
    const progress = still ? 1.13 : hoverTime
    const reading = active === 'papers' && enabled('papers')
    if (enabled('vista')) sky(time, reading)
    if (enabled('lamp')) {
      candle(tools, time, 1516, 254)
      candle(tools, time, 1457, 307)
      candle(tools, time, 1577, 296)
    }
    if (enabled('room')) {
      candle(tools, time, 298, 188)
      candle(tools, time, 1246, 529, 0.7)
    }
    if (enabled('frame')) candle(tools, time, 1280, 484)
    if (enabled('desk')) candle(tools, time, 131, 677)
    if (active === 'engineering' && enabled('engineering')) astrolabe(progress)
    if (active === 'games' && enabled('games')) chess(progress)
    if (reading) {
      ctx.save()
      ctx.translate(1334, 613)
      ctx.rotate(0.065)
      ring(0, 0, 48, 34, '#fff9ce', 3)
      const angle = progress * 1.3
      gleam(48 * cos(angle), 34 * sin(angle), 12, '#fffddd')
      ctx.restore()
    }
  }
}
