import { createTools } from './tools'

const { sin, cos, PI: pi } = Math
const turn = pi * 2
const degree = pi / 180
const pink = '#f1a0ee',
  blue = '#55e8ff',
  lilac = '#b3b0ff'
const clamp = v => Math.max(0, Math.min(1, v))
const flights = [
  { y: 72, speed: 36, offset: 382, size: 1, tail: blue },
  { y: 141, speed: -52, offset: 966, size: 1.5, tail: pink },
  { y: 228, speed: 74, offset: 608, size: 2, tail: blue }
]
// Antennae on the waterfront towers and the two ends of the helipad.
const beacons = [
  [871, 133],
  [931, 97],
  [1068, 43],
  [1108, 60],
  [1169, 59],
  [1176, 10],
  [1185, 32],
  [1190, 296]
]
const caseLEDs = [194, 210, 225, 405, 421]
const joints = [
  [1440, 691],
  [1454, 644],
  [1397, 630],
  [1370, 652]
]

export function createCyber(ctx, backdrop, vistaRect) {
  const tools = createTools(ctx)
  const { line, ring, gleam, halo } = tools
  let projection
  const skyline = createTools(backdrop)
  function drawCity(t, ctx = backdrop) {
    const { line, halo } = skyline
    ctx.save()
    ctx.scale(vistaRect[2] / 1231, vistaRect[3] / 432)
    for (const [x, y] of beacons) {
      const pulse = Math.max(0, cos(t * 2.15 + x * 0.013)) ** 6
      if (pulse < 0.03) continue
      ctx.globalAlpha = pulse
      halo(x, y, 11, '#f39cffac')
      ctx.fillStyle = '#ffddff'
      ctx.fillRect(x - 1, y - 1, 3, 3)
    }
    // Broken reflections of the bridge lights, between the two quays.
    for (let i = 0; i < 36; i++) {
      const x = 601 + ((i * 29) % 95)
      const y = 237 + ((i * 17) % 32)
      ctx.globalAlpha = 0.15 + 0.14 * sin(t * 2 + i * 7)
      ctx.fillStyle = i % 3 ? '#88ffff' : '#f5baff'
      ctx.fillRect(Math.round(x + 2 * sin(t + i)), y, 2 + (i % 6), 1)
    }
    ctx.globalAlpha = 1
    // Wrap off the glass so even the longest light trail clears the frame.
    for (const { y, speed, offset, size, tail } of flights) {
      const travel = (offset + t * Math.abs(speed)) % 1420
      const x = speed > 0 ? travel - 94 : 1326 - travel
      ctx.save()
      ctx.translate(Math.round(x), y + Math.round(sin(t * 0.48 + y) * size))
      ctx.scale(Math.sign(speed) * size, size)
      ctx.fillStyle = tail
      for (let i = 0; i < 4; i++) {
        ctx.globalAlpha = 0.48 - 0.13 * i
        ctx.fillRect(-12 - 5 * i, 0, 5, 1)
      }
      ctx.globalAlpha = 1
      ctx.fillStyle = '#0c1232'
      ctx.fillRect(-7, -1, 14, 3)
      ctx.fillRect(-4, -3, 7, 2)
      ctx.fillStyle = '#97bdea'
      ctx.fillRect(-3, -3, 5, 1)
      ctx.fillRect(2, -2, 2, 1)
      ctx.fillRect(4, -1, 3, 1)
      halo(-7, 0, 7, tail + 'c0')
      ctx.fillStyle = tail
      ctx.fillRect(-8, -1, 3, 2)
      ctx.fillStyle = '#e0ffff'
      ctx.fillRect(6, 0, 2, 1)
      ctx.restore()
    }
    for (let i = 0; i < 182; i++) {
      const k = (t * (0.51 + 0.27 * (i % 4)) + 0.157 * i) % 1
      const x = Math.round(((i * 709) % 1240) - 8 * k),
        y = Math.round(k * 489) - 56
      ctx.globalAlpha = (i % 5 === 0 ? 0.37 : 0.21) * sin(pi * k)
      line(
        [
          [x, y],
          [x - 1, y + 10 + (i % 5) * 6]
        ],
        i % 4 ? '#92eaff' : '#f0fffe',
        i % 5 === 0 ? 2.6 : 1.6
      )
    }
    for (let j = 0; j < 21; j++) {
      const k = (t * 0.097 + 0.159 * j) % 1,
        x = 31 + ((j * 461) % 1188),
        y = 8 + k * 401
      ctx.globalAlpha = 0.58 * sin(pi * k)
      line(
        [
          [x + 1, y - 15],
          [x, y]
        ],
        '#64d9ee',
        1.8
      )
      ctx.fillStyle = '#dafaff'
      ctx.fillRect(x - 1, y, 3, 5)
    }
    ctx.restore()
  }

  function drawIndicators(t) {
    for (let j = 0; j < caseLEDs.length; j++) {
      const x = caseLEDs[j],
        k = 0.5 + 0.5 * cos(t * 2.1 - j * 1.05)
      ctx.fillStyle = j === 2 ? '#e1c6ff' : '#84f5ff'
      ctx.globalAlpha = 0.14 + 0.54 * k
      ctx.fillRect(x, 620, 12, 3)
    }
    ctx.globalAlpha = 1
  }

  function drawLamp(t, charge) {
    const lane = 136 + ((t * 0.17) % 1) * 143
    ctx.save()
    ctx.beginPath()
    ctx.rect(134, 325, 152, 7)
    ctx.clip()
    halo(lane, 328, 34 + 16 * charge, '#cdfaffad')
    ctx.restore()
    for (let n = 0; n < 3; n++) {
      ctx.globalAlpha = 0.26 + 0.24 * cos(t * 2 - n * 1.35) + charge * 0.36
      ctx.fillStyle = charge ? '#b5faff' : '#a8aeee'
      ctx.fillRect(230 + n * 23, 300, 17, 4)
    }
    ctx.globalAlpha = 1
  }

  function drawTerminal(u) {
    const reveal = Math.min(1, u * 3.8),
      lift = 1 - (1 - reveal) ** 3
    ctx.save()
    ctx.beginPath()
    ctx.roundRect(257, 407, 178, 146, 10)
    ctx.clip()
    ctx.globalAlpha = lift
    ctx.fillStyle = '#071329'
    ctx.fillRect(254, 401, 185, 161)
    const trace = '#6de6fc',
      hot = '#dfb1ff',
      a = pi * 0.25 + u * 0.54 * lift
    for (let i = 0; i < 8; i++) {
      const x = 265 + 22 * i
      line(
        [
          [x, 410],
          [x, 555]
        ],
        '#0b2b34',
        1.5
      )
      line(
        [
          [256, 415 + 21 * i],
          [436, 415 + 21 * i]
        ],
        '#0b2b34',
        1.5
      )
    }
    const point = (x, z, h) => [
      Math.round(346 + x * cos(a) - z * sin(a)),
      Math.round(486 + 0.485 * (x * sin(a) + z * cos(a)) - h)
    ]
    function square(r, h) {
      return [
        [-r, -r],
        [r, -r],
        [r, r],
        [-r, r],
        [-r, -r]
      ].map(([x, z]) => point(x, z, h))
    }
    function plane(r, h, ink, fill, weight) {
      const corners = square(r, h)
      ctx.beginPath()
      ctx.moveTo(...corners[0])
      for (const point of corners.slice(1)) ctx.lineTo(...point)
      ctx.fillStyle = fill
      ctx.fill()
      ctx.lineWidth = weight
      ctx.strokeStyle = ink
      ctx.stroke()
      return corners
    }
    const motion = lift * (1 + 0.08 * sin(u * 3))
    const grid = plane(46, -17 * motion, trace, '#044356c2', 2.5)
    for (let j = 0; j < 4; j++) {
      const [ax, ay] = grid[j],
        [bx, by] = grid[j + 1]
      for (let k = 1; k <= 6; k++) {
        const x = ax + ((bx - ax) * k) / 7,
          y = ay + ((by - ay) * k) / 7
        line(
          [
            [x, y],
            [x, y + 9],
            [x + (x - 346) * 0.08, y + 11]
          ],
          k % 2 ? '#61f9ff' : '#159dbf',
          2.4
        )
      }
    }
    const lower = square(36, -17 * motion),
      middle = square(36, 0),
      upper = square(36, 24 * motion)
    for (let i = 0; i < 4; i++)
      line([lower[i], middle[i], upper[i]], '#aaffff99', 2)
    plane(39, 3, '#c5ffff', '#043450ce', 2.8)
    plane(32, 23 * motion, hot, '#36306ce3', 3)
    plane(18, 23 * motion, '#ffe1fc', '#bc83de', 2)
    halo(346, 486 - 23 * motion, 38, '#dfa5f385')
    const y = 408 + ((u * 0.68) % 1) * 144
    line(
      [
        [258, y],
        [436, y]
      ],
      '#55fcff93',
      2
    )
    for (let i = 0; i < 7; i++) {
      ctx.fillStyle = (Math.floor(u * 6) + i) % 5 === 0 ? hot : trace
      ctx.fillRect(265, 418 + i * 6, 5 + (i % 3) * 3, 3)
      ctx.fillRect(423 - 5 * (i % 2), 535 - i * 6, 5 + (i % 2) * 5, 3)
    }
    ctx.restore()
  }

  function drawManual(u) {
    ctx.save()
    ctx.shadowColor = '#36d9ff'
    ctx.shadowBlur = 4
    for (let i = 0; i < joints.length; i++) {
      const k = clamp(u * 4 - i)
      ctx.globalAlpha = k
      const [x, y] = joints[i]
      if (i) {
        const [px, py] = joints[i - 1]
        line(
          [
            [px, py],
            [px + (x - px) * k, py + (y - py) * k]
          ],
          '#8effff',
          3
        )
      }
      ring(x, y, 7, 6, '#eef5ff', 3)
    }
    ctx.globalAlpha = 0.74 + 0.26 * sin(u * 5)
    ring(1235, 650, 25, 19, '#9bffff', 3, u * 1.6, u * 1.6 + 4.9)
    ctx.restore()
  }
  function drawCollar(u) {
    halo(255, 210, 21 + 6 * cos(u * 3), '#69ddecad')
    gleam(255, 210, 6, '#ebffff')
    for (let i = 0; i < 3; i++) {
      const v = (u * 0.6 + i / 3) % 1
      ctx.globalAlpha = 1 - v
      ring(268, 187, 5 + 25 * v, 5 + 25 * v, '#9cf7ff', 2, -1.55, -0.3)
    }
    ctx.globalAlpha = 1
  }

  return function drawCyber({ time, hoverTime, active, still, enabled }) {
    if (enabled('vista')) drawCity(time)
    const computer = enabled('engineering')
    const inspecting = computer && active === 'engineering'
    if (computer) drawIndicators(time)
    if (enabled('lamp'))
      drawLamp(time, inspecting ? (still ? 1 : clamp(hoverTime * 3.5)) : 0)
    if (inspecting) drawTerminal(hoverTime)
    if (enabled('games')) {
      projection ??= createProjection(ctx, tools)
      projection(time, hoverTime, active === 'games', still)
    }
    if (active === 'papers' && enabled('papers')) drawManual(hoverTime)
    if (active === 'cat' && enabled('cat')) drawCollar(hoverTime)
  }
}

// Perspective camera pitched 15° toward the desk. The last two coordinates
// are also used to sort and scale the nodes as they drift in depth.
const interpolate = (a, b, k) => b.map((v, j) => a[j] + (v - a[j]) * k)
const project = ([x, y, z]) => {
  const depth = z * 0.966 - y * 0.259,
    scale = 1100 / (1100 - depth)
  return [x * scale, (y * 0.966 + z * 0.259) * scale, depth, scale]
}
function sphere(lon, lat) {
  const r = cos(lat)
  return [r * sin(lon), -sin(lat), r * cos(lon)]
}
const ports = [
  [10, 51],
  [30, 31],
  [57, 26],
  [103, 2],
  [139, 35],
  [121, 31],
  [77, 28],
  [-74, 40],
  [-46, -23],
  [-118, 34],
  [152, -32],
  [37, 55],
  [18, -32]
].map(([a, b]) => sphere(a * degree, b * degree))
const nodeSizes = [18, 9.5, 13.5, 9.5, 9.5]
const nodes = [
  [-250, 10, 0],
  [-204, -35, -36],
  [-166, 0, 15],
  [-225, 37, 77],
  [-146, 57, -30],
  [247, 12, 0],
  [208, -36, -33],
  [160, 4, 7],
  [217, 46, 55],
  [144, 52, -30]
]
const topology = [
  [0, 1],
  [0, 3],
  [1, 2],
  [2, 3],
  [3, 4],
  [2, 4]
]
const links = [
  [0, 2],
  [1, 3],
  [2, 6],
  [3, 5],
  [4, 10],
  [0, 7],
  [8, 9],
  [11, 5],
  [7, 8],
  [1, 12]
]

// Sample stylized continent outlines in longitude/latitude, once in the
// identity transform. The caller scales the context to the current display.
function buildGlobe(ctx) {
  const pointCloud = []
  const land = new Path2D(
    'M-168 65L-157 71L-137 69L-116 72L-104 68L-92 73L-77 72L-60 60L-64 50L-75 44L-82 30L-98 24L-85 15L-77 9L-89 12L-106 23L-120 32L-128 50L-143 60L-165 55Z M-81 8L-71 12L-54 5L-49 -1L-34 -8L-40 -21L-58 -39L-67 -55L-75 -53L-70 -26L-81 -6Z M-72 79L-44 83L-21 78L-27 63L-46 59L-54 68Z M-18 14L-12 28L-4 36L16 37L30 31L37 23L44 11L52 10L42 -2L39 -14L28 -33L16 -35L12 -23L12 -6L6 5L-10 5Z M-10 36L-10 44L-1 46L9 55L5 61L18 70L37 68L38 61L61 70L88 74L121 70L133 65L159 67L177 64L166 56L154 57L143 51L131 43L123 40L119 30L109 20L103 6L98 15L88 23L79 7L70 24L55 28L40 15L34 31L20 39L15 43L11 37L5 43Z M111 -20L120 -16L135 -12L140 -17L147 -10L155 -26L145 -38L127 -32L114 -35Z M94 6L106 1L120 5L119 -7L131 -8L139 -3L153 -8L149 -11L124 -9L107 -8Z M129 29L142 45L143 36L134 31Z M-9 50L-4 59L2 53Z M44 -14L50 -12L47 -25L44 -22Z'
  )
  ctx.save()
  ctx.resetTransform()
  for (let lat = -54; lat <= 81; lat += 3.2) {
    const step = 3.35 / cos(lat * degree)
    for (let lon = -178; lon < 180; lon += step)
      if (ctx.isPointInPath(land, lon, lat))
        pointCloud.push(sphere(lon * degree, lat * degree))
  }
  ctx.restore()
  const mesh = []
  for (let i = -3; i <= 3; i++)
    mesh.push(
      Array.from({ length: 73 }, (_, j) =>
        sphere((j * turn) / 72, i * 22.5 * degree)
      )
    )
  for (let i = 0; i < 14; i++)
    mesh.push(
      Array.from({ length: 37 }, (_, j) =>
        sphere((i * turn) / 14, j * 5 * degree - pi / 2)
      )
    )
  const routes = links.map(([a, b]) => {
    const start = ports[a],
      end = ports[b]
    const arc = Array.from({ length: 21 }, (_, i) => {
      const point = interpolate(start, end, i / 20)
      const length = Math.hypot(...point)
      return {
        unit: point.map(v => v / length),
        height: sin((pi * i) / 20) * 19
      }
    })
    return { start, end, arc }
  })
  return { mesh, pointCloud, routes }
}

function createProjection(ctx, { halo, ring }) {
  const { mesh, pointCloud, routes } = buildGlobe(ctx)
  const outline = (pts, color, width = 1.5, fill = '') => {
    ctx.beginPath()
    ctx.moveTo(pts[0][0], pts[0][1])
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1])
    if (fill) {
      ctx.closePath()
      ctx.fillStyle = fill
      ctx.fill()
    }
    if (width) {
      ctx.strokeStyle = color
      ctx.lineWidth = width
      ctx.stroke()
    }
  }

  function drawGlobe(t, r, opening) {
    const spin = -0.84 - t * 0.139 - opening * 0.13,
      s = sin(spin),
      cs = cos(spin)
    const rot = ([x, y, z], size = r) =>
      project([(x * cs + z * s) * size, y * size, (z * cs - x * s) * size])
    const ocean = ctx.createRadialGradient(13, 3, r * 0.24, 0, 0, r)
    ocean.addColorStop(0, '#122361ed')
    ocean.addColorStop(0.74, '#084477eb')
    ocean.addColorStop(0.96, '#1569a5ea')
    ocean.addColorStop(1, '#71ecff')
    ctx.save()
    ctx.beginPath()
    ctx.arc(0, 0, r, 0, turn)
    ctx.fillStyle = ocean
    ctx.fill()
    ctx.clip()
    ctx.beginPath()
    for (const curve of mesh) {
      let pen = false
      for (const v of curve) {
        const [x, y, z] = rot(v)
        if (z < 0) {
          pen = false
          continue
        }
        if (pen) ctx.lineTo(x, y)
        else ctx.moveTo(x, y)
        pen = true
      }
    }
    ctx.strokeStyle = '#79dafa69'
    ctx.lineWidth = 1.25
    ctx.stroke()
    for (const v of pointCloud) {
      const [x, y, z] = rot(v)
      if (z < 4) continue
      const d = z > r * 0.35 ? 3.6 : 2.5
      ctx.fillStyle = z > r * 0.38 ? '#58e6f6' : '#65bafa'
      ctx.fillRect(Math.round(x - d / 2), Math.round(y - d / 2), d, d)
    }
    ctx.restore()
    ring(0, 0, r, r, '#a1faff', 2.7)
    ring(0, 0, r + 4, r + 4, '#6199ff85', 1.8)
    for (const [idx, { start, end, arc }] of routes.entries()) {
      if (rot(start)[2] < 0 || rot(end)[2] < 0) continue
      const pts = arc.map(({ unit, height }) => rot(unit, r + height))
      outline(pts, '#bbeeffba', 1.8)
      const [x, y] = pts[Math.floor(((t * 0.42 + idx * 0.271) % 1) * 20)]
      ctx.fillStyle = '#fff3ff'
      ctx.fillRect(x - 2, y - 2, 4, 4)
    }
    for (const v of ports) {
      const [x, y, z] = rot(v)
      if (z < 0) continue
      halo(x, y, 11, '#c2b1ffca')
      ring(x, y, 4, 4, '#e3e7ff', 2)
    }
  }

  function drawNode([x, y, , k], threat, size, angle) {
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(k * size, k * size)
    const col = threat ? pink : blue
    halo(0, 0, 2.1, threat ? '#ea5aff5a' : '#23deff5a')
    if (threat) {
      const corners = [0, 1, 2, 3].map(i => [
        cos(angle + (i * pi) / 2),
        sin(angle + (i * pi) / 2) * 0.33
      ])
      for (let i = 0; i < 4; i++) {
        const a = corners[i],
          b = corners[(i + 1) % 4]
        if (a[1] + b[1] < 0) continue
        outline(
          [[0, -1.24], a, b],
          '#ffc6ff',
          0.125,
          i % 2 ? '#d669db' : '#773cab'
        )
        outline([[0, 1.24], a, b], col, 0.125, i % 2 ? '#703bc1' : '#441968')
      }
    } else {
      outline(
        [
          [-0.96, -0.5],
          [0, -1],
          [0.96, -0.5],
          [0, 0]
        ],
        '#b1fcff',
        0.13,
        '#4fd4ef'
      )
      outline(
        [
          [-0.96, -0.5],
          [0, 0],
          [0, 1.04],
          [-0.96, 0.55]
        ],
        col,
        0.13,
        '#195eac'
      )
      outline(
        [
          [0.96, -0.5],
          [0, 0],
          [0, 1.04],
          [0.96, 0.55]
        ],
        col,
        0.13,
        '#093678'
      )
    }
    ctx.restore()
  }

  // The shield wraps the left face of the globe. Membership is constant,
  // vertex depth changes when hovering expands the globe.
  const cells = []
  for (let i = -3; i <= 3; i++)
    for (let j = -4; j <= 4; j++) {
      const y = 1.5 * i * 13,
        z = (j + (i % 2 === 0 ? 0 : 0.5)) * 22.52 + 30
      if (Math.hypot(y, z - 30) > 72) continue
      cells.push([y, z])
    }
  function beam(t, ground) {
    const light = ctx.createLinearGradient(0, 0, 0, ground)
    light.addColorStop(0, '#3585ff03')
    light.addColorStop(0.72, '#52deff38')
    light.addColorStop(1, '#c8faff62')
    outline(
      [
        [-139, 0],
        [139, 0],
        [29, ground],
        [-29, ground]
      ],
      null,
      0,
      light
    )
    for (let j = 0; j < 36; j++) {
      const v = (t * 0.39 + j * 0.313) % 1,
        px = sin(j * 1.7) * (44 + v * 156)
      ctx.globalAlpha = 0.74 * sin(v * pi)
      ctx.fillStyle = j % 4 ? '#a9f5ff' : '#e8baff'
      ctx.fillRect(px, ground - 147 * v, 2, 3 + (j % 4))
    }
    ctx.globalAlpha = 1
    for (let j = 0; j < 4; j++) {
      const k = t * 0.84 + (j * pi) / 2
      ring(0, ground - 13, 130, 30, j % 2 ? blue : lilac, 2.7, k, k + 0.58)
    }
    halo(0, 0, 148, '#008cff89')
  }

  function network(t) {
    const graph = nodes.map(([x, y, z], i) =>
      project([
        x + sin(t * 0.61 + i) * 5,
        y + cos(t * 0.83 + 2 * i) * 7,
        z + sin(t * 0.55 + i) * 14
      ])
    )
    for (let side = 0; side <= 1; side++)
      for (const [a, b] of topology) {
        const p = graph[side * nodeSizes.length + a],
          q = graph[side * nodeSizes.length + b]
        outline([p, q], side ? '#65cdee96' : '#ea9bff8c', 2)
        const [px, py] = interpolate(p, q, (t * 0.39 + a * 0.31 + b * 0.27) % 1)
        ctx.fillStyle = side ? blue : pink
        ctx.fillRect(px - 2, py - 2, 4, 4)
      }
    for (const idx of [7, 9]) {
      const anchor = graph[idx],
        center = [65, idx === 7 ? -17 : 36]
      outline([anchor, center], '#79eeffab', 2)
      const [px, py] = interpolate(anchor, center, (t * 0.72 + idx * 0.24) % 1)
      halo(px, py, 12, '#74ffffc0')
      ring(px, py, 2.6, 2.6, '#deffff', 2.3)
    }
    return graph
  }

  function drawShield(r, open, active, phase) {
    const shield = (dy, dz) =>
      project([
        -Math.sqrt(Math.max(1, (r + 29) ** 2 - dy * dy - dz * dz)),
        dy,
        dz
      ])
    const impact = shield(-7, 32)
    for (const [dy, dz] of cells) {
      const points = []
      for (let j = 0; j < 6; j++) {
        const angle = pi / 6 + (j * pi) / 3
        points.push(shield(dy + 12.6 * sin(angle), dz + 12.6 * cos(angle)))
      }
      const range = Math.hypot(dy + 7, dz - 32)
      const wave = active
        ? Math.max(0, 1 - Math.abs(range - (phase - 1) * 137) / 23)
        : 0
      ctx.globalAlpha =
        (0.24 + 0.37 * open + 0.37 * wave) *
        clamp((dz + 31) / 47) *
        clamp((90 - range) / 34)
      outline(points, '#94fdff', 1.75, wave > 0.1 ? '#58fbffb0' : '#279cff53')
    }
    ctx.globalAlpha = 1
    return impact
  }

  function drawSignal(t, graph, impact, active, phase) {
    const path = [graph[0], graph[2], impact]
    outline(path, '#f08ce99c', 2.5)
    const progress = active ? clamp(phase / 0.99) : 0.19 + ((t * 0.26) % 0.61)
    const probe = at =>
      at < 0.55
        ? interpolate(path[0], path[1], at / 0.55)
        : interpolate(path[1], path[2], (at - 0.55) / 0.45)
    const byDepth = graph
      .map((point, index) => ({ point, index }))
      .sort((a, b) => a.point[2] - b.point[2])
    for (const { point, index } of byDepth) {
      const size = nodeSizes[index % nodeSizes.length]
      drawNode(point, index < nodeSizes.length, size, t * 0.81 + index * 0.55)
    }
    ctx.globalAlpha = active ? 1 - clamp((phase - 1.01) * 5) : 0.88
    for (let j = 0; j < 4; j++) {
      const v = progress - 0.051 * j
      if (v <= 0) continue
      const [px, py] = probe(v)
      ctx.globalAlpha *= 0.87
      outline(
        [
          [px - 10, py - 7],
          [px, py],
          [px - 10, py + 7]
        ],
        '#ffd9ff',
        3.4
      )
      halo(px, py, 11, '#ff72ebcf')
    }
    ctx.globalAlpha = 1
    const hit = active ? Math.max(0, 1 - Math.abs(phase - 1.07) * 2.55) : 0
    if (hit > 0) {
      const [mx, my] = impact
      ctx.globalAlpha = hit
      halo(mx, my, 45, '#78f5ffd6')
      ring(mx, my, 8, 13, '#d9fdff', 3)
      for (let i = 0; i < 9; i++) {
        const angle = pi * 0.58 + i * 0.36,
          k = 15 + clamp((phase - 1) * 2.6) * (29 + (i % 4) * 6)
        const offset = d => [mx + cos(angle) * d, my + sin(angle) * d]
        outline([offset(k - 7), offset(k)], i % 2 ? pink : blue, 2.5)
      }
    }
    if (active && phase > 1.05 && phase < 2.5) {
      const v = clamp((phase - 1.05) / 1.45)
      ctx.globalAlpha = sin(pi * v)
      const a = interpolate(impact, graph[3], v)
      const b = interpolate(impact, graph[3], Math.max(0, v - 0.19))
      outline([a, b], '#84f6ff', 3)
      halo(a[0], a[1], 16, '#a1eaffb5')
    }
  }

  return function drawProjection(t, u, active, still) {
    const open = active ? 1 - (1 - clamp(u * 2.45)) ** 3 : 0
    // Hold the interception itself for reduced motion or a paused scene.
    const phase = active ? (still ? 1.05 : u % 2.85) : 0
    const y = 531 + sin(t * 1.6) * 3 - open * 10,
      r = 80 + 7 * open
    ctx.save()
    ctx.translate(855, y)
    ctx.lineJoin = 'round'
    beam(t, 667 - y)
    const graph = network(t)
    drawGlobe(t, r, open)
    const impact = drawShield(r, open, active, phase)
    drawSignal(t, graph, impact, active, phase)
    ctx.restore()
  }
}
