import { createTools } from './tools'

const { cos, sin, PI } = Math
const turn = 2 * PI

// Source pixels in habitat/vista.webp. The reticle and the traffic share
// this reference frame even when the window moves or changes aspect ratio.
const vistaWidth = 2132
const vistaHeight = 737
const beacons = [
  [89, 131],
  [108, 136],
  [318, 23],
  [945, 122],
  [956, 69],
  [1352, 52],
  [1392, 13],
  [1530, 15],
  [1803, 459],
  [1817, 416]
]
const stars = [
  [48, 150],
  [177, 56],
  [207, 86],
  [183, 141],
  [94, 253],
  [213, 134],
  [867, 25],
  [863, 57],
  [888, 103],
  [1001, 55],
  [1035, 25],
  [1078, 9],
  [1170, 45],
  [1218, 22],
  [1252, 11],
  [444, 604],
  [517, 589]
]

function makeWindow(ctx, [, , width, height]) {
  const { halo, gleam } = createTools(ctx)
  const shuttle = new Path2D('M29 -3H36V-5H41V-2H48V2H43V4H31V2H29Z')
  return time => {
    ctx.save()
    ctx.scale(width / vistaWidth, height / vistaHeight)
    stars.forEach(([x, y], i) => {
      const shine = Math.max(0, sin(time * 1.9 + i * 2.4)) ** 6
      if (shine < 0.04) return
      ctx.globalAlpha = shine
      gleam(x, y, 3 + shine * 4, '#e8faff')
    })
    beacons.forEach(([x, y], i) => {
      const pulse = Math.max(0, cos((time * turn) / 1.9 + (i % 3) * 0.3)) ** 4
      if (pulse < 0.03) return
      ctx.globalAlpha = pulse
      halo(x, y, 21, '#ff582dc7')
      gleam(x, y, 5, '#ffe3ab')
    })
    ctx.globalAlpha = 1

    // Match the diagonal lanes of the painted ferries, including the exhaust.
    const x = -90 + (vistaWidth + 90) * ((time / 32) % 1)
    ctx.translate(x, 701 - x * 0.305)
    ctx.rotate(-Math.atan(0.305))
    ctx.scale(1.6, 1.6)
    ctx.fillStyle = '#569edc'
    ctx.fillRect(0, 0, 32, 2)
    ctx.fillStyle = '#cefafa'
    ctx.fillRect(19, -1, 13, 3)
    ctx.fillStyle = '#ffddb1'
    ctx.fill(shuttle)
    ctx.fillStyle = '#15304b'
    ctx.fillRect(37, -2, 6, 3)
    ctx.restore()
  }
}

// The terminal's 184 × 156 display is slanted in the original artwork.
function makeTerminal(ctx) {
  const screen = document.createElement('canvas')
  screen.width = 184
  screen.height = 156
  const crt = screen.getContext('2d')
  const { ring, line } = createTools(crt)
  const glass = new Path2D(
    'M4 20Q4 9 14 9L167 6Q178 6 179 18L181 124Q181 142 169 143L16 153Q5 154 5 143Z'
  )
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
  const ocean = crt.createLinearGradient(0, 96, 0, 148)
  ocean.addColorStop(0, '#56cce9')
  ocean.addColorStop(0.5, '#186089')
  ocean.addColorStop(1, '#092847')
  const vignette = crt.createRadialGradient(90, 75, 48, 90, 75, 101)
  vignette.addColorStop(0, '#0d032500')
  vignette.addColorStop(0.78, '#0d032517')
  vignette.addColorStop(1, '#0d03258a')

  function planet(t) {
    crt.fillStyle = '#041628'
    crt.fillRect(0, 0, 184, 156)
    crt.fillStyle = '#c0f6ff'
    for (const [x, y] of stars) crt.fillRect(x, y, 1.5, 1.5)
    crt.save()
    crt.beginPath()
    crt.arc(109, 322, 220, 0, turn)
    crt.fillStyle = ocean
    crt.fill()
    crt.strokeStyle = '#8ef3ff'
    crt.lineWidth = 2
    crt.stroke()
    crt.clip()
    for (let i = 0; i < 40; i++) {
      const x = ((((i * 37 + 240 - t * 4) % 230) + 230) % 230) - 18
      crt.fillStyle = i % 2 ? '#b8ffff4d' : '#dafcff69'
      crt.fillRect(Math.round(x), 104 + ((61 * i) % 43), (i % 4) * 7 + 7, 2)
    }
    crt.restore()
  }
  function trajectory(t, radius, fade) {
    const theta = t * 1.1 + 1
    ring(0, 0, radius, 51, '#fdce767d', 1.4)
    const position = a => [radius * cos(a), 51 * sin(a)]
    for (let i = 0; i < 18; i++) {
      const a = theta - 0.034 * i
      crt.globalAlpha = (1 - i / 18) * fade
      line([position(a), position(a - 0.042)], '#ffbd55', 3)
    }
    crt.globalAlpha = fade
    crt.translate(...position(theta))
    crt.rotate(Math.atan2(51 * cos(theta), -radius * sin(theta)))
    crt.fillStyle = '#ffe294'
    crt.beginPath()
    crt.moveTo(9, 0)
    crt.lineTo(-6, -5)
    crt.lineTo(-3, 0)
    crt.lineTo(-6, 5)
    crt.closePath()
    crt.fill()
  }
  function station(t, active) {
    const fade = active ? Math.min(1, t * 3) : 0
    const r = 58 + 9 * fade
    crt.save()
    crt.translate(92, 67)
    crt.rotate(-0.42)
    crt.save()
    crt.scale(1, 0.53)
    ring(0, 0, r + 4, r + 4, '#9deffe', 3)
    ring(0, 0, r - 5, r - 5, '#64c8dc', 2)
    for (let j = 0; j < 16; j++) {
      const a = (j * turn) / 16 + t * 0.22
      const color = active ? (j % 4 === 0 ? '#ffab4d' : '#d5f8ff') : '#4da4ba'
      ring(0, 0, r, r, color, 6, a, a + 0.33)
      if (j % 2 === 0)
        line(
          [
            [0, 0],
            [(r - 4) * cos(a), (r - 4) * sin(a)]
          ],
          '#76d5ecb0',
          1.6
        )
    }
    crt.restore()
    line(
      [
        [0, -36],
        [0, 37]
      ],
      '#ebfaff',
      4
    )
    crt.fillStyle = '#55b8da'
    for (const y of [-27, -15, 11, 24]) crt.fillRect(-8, y, 16, 5)
    crt.fillStyle = '#ffbc69'
    crt.fillRect(-4, -5, 8, 9)
    if (active) trajectory(t, r + 20, fade)
    crt.restore()
  }
  function refresh(t, active) {
    crt.clearRect(0, 0, 184, 156)
    crt.save()
    crt.clip(glass)
    planet(t)
    station(t, active)
    for (let i = 0; i < 10; i++) {
      const w = i % 3 ? 3 : 7
      crt.fillStyle =
        i === Math.round(4 + 3 * sin(t)) && active ? '#ffc361' : '#64bfd7'
      crt.fillRect(12, 33 + i * 8, w, 2)
      crt.fillRect(173 - w, 33 + i * 8, w, 2)
    }
    crt.fillStyle = vignette
    crt.fillRect(0, 0, 184, 156)
    crt.fillStyle = '#00101d23'
    for (let y = 6; y < 156; y += 3) crt.fillRect(0, y, 184, 1)
    crt.restore()
  }
  let idle = false
  return (time, active) => {
    if (active || !idle) refresh(active ? time : 0, active)
    idle = !active
    ctx.save()
    ctx.imageSmoothingEnabled = false
    ctx.transform(1.025, 0, 0.092, 1.04, 185, 455)
    ctx.drawImage(screen, 0, 0)
    ctx.restore()
  }
}

function makeBoard(ctx) {
  // Coordinates in habitat/games.webp, relative to its upper-left corner.
  const rim = new Path2D('M74 52L158 11H391L463 52L495 158L423 204H114L44 158Z')
  // The printed flight path is asymmetric. Run one rounded dash along it.
  const orbit = new Path2D(
    'M129 68C128 54 165 45 209 46C245 46 264 54 293 64C336 77 364 89 364 100C365 113 294 112 246 104C186 95 130 84 129 68Z'
  )
  const orbitLength = 503.5
  const { ring } = createTools(ctx)
  return time => {
    ctx.save()
    ctx.translate(548, 565)
    ctx.strokeStyle = '#76fff6'
    ctx.lineWidth = 3
    ctx.setLineDash([7, 9])
    ctx.stroke(rim)
    const progress = (time % 4) / 4
    ctx.save()
    ctx.setLineDash([1, orbitLength - 1])
    ctx.lineDashOffset = -progress * orbitLength
    ctx.lineCap = 'round'
    ctx.lineWidth = 10
    ctx.strokeStyle = '#f7ffe2'
    ctx.stroke(orbit)
    ctx.restore()
    // The projection rotates around the globe printed on the game board.
    ctx.setLineDash([])
    ctx.translate(267, 80)
    ctx.rotate(progress * turn)
    ring(0, 0, 72, 23, '#76fff6', 2)
    ctx.restore()
  }
}

export function createHabitat(ctx, backdrop, vistaRect) {
  const windowView = makeWindow(backdrop, vistaRect)
  const terminal = makeTerminal(ctx)
  const board = makeBoard(ctx)
  const { ring } = createTools(ctx)
  const [left, top, width, height] = vistaRect
  // Link the arch on the right page to the upper docking hub.
  const x = left + (624 * width) / vistaWidth
  const y = top + (279 * height) / vistaHeight
  const route = new Path2D()
  route.moveTo(1435, 640)
  route.lineTo(1396, 549)
  route.lineTo(1203, 486)
  route.lineTo(x + 100, y + 67)
  route.lineTo(x, y)
  const crosshair = new Path2D('M0 -43V-19M0 19V43M-43 0H-17M18 0H43')
  const tag = new Path2D('M-128 -12L-112 -27H-50V-9H-128Z')
  function target(time) {
    ctx.save()
    ctx.strokeStyle = '#95f8ff'
    ctx.lineWidth = 3
    ctx.setLineDash([7, 6])
    ctx.lineDashOffset = ((time % 2.2) * 65) / 2.2
    ctx.stroke(route)
    ctx.setLineDash([])
    ring(1435, 640, 18, 18, '#95f8ff', 3)
    ctx.translate(x, y)
    ctx.stroke(crosshair)
    ring(0, 0, 32, 32, '#95f8ff', 3)
    ctx.fillStyle = '#131c32'
    ctx.fill(tag)
    ctx.fillStyle = '#b4fcfd'
    ctx.fillRect(-113, -22, 5, 5)
    ctx.fillRect(-102, -22, 19, 5)
    ctx.fillRect(-78, -22, 20, 5)
    ctx.restore()
  }
  return function draw({ time, hoverTime, active, enabled, still }) {
    const vista = enabled('vista')
    if (vista) windowView(time)
    if (enabled('engineering'))
      terminal(still ? 1.13 : hoverTime, active === 'engineering')
    if (!active || !enabled(active)) return
    ctx.save()
    ctx.globalAlpha = still ? 1 : Math.min(1, hoverTime / 0.26)
    if (active === 'games') board(time)
    if (active === 'papers' && vista) target(time)
    ctx.restore()
  }
}
