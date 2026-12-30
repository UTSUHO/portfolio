// Sky effects follow the local vista, while desk sprites follow the 1672 × 941 room.
const reactions = ['engineering', 'games', 'cat', 'papers']
const round = Math.round

function brush(ctx, step) {
  function rect(x, y, w, h, color, opacity = 1) {
    ctx.globalAlpha = opacity
    ctx.fillStyle = color
    ctx.fillRect(
      round(x / step),
      round(y / step),
      Math.max(1, round(w / step)),
      Math.max(1, round(h / step))
    )
  }
  function poly(points, color, alpha = 1, edge = false) {
    ctx.globalAlpha = alpha
    ctx.beginPath()
    points.forEach(([x, y], i) =>
      i
        ? ctx.lineTo(round(x / step), round(y / step))
        : ctx.moveTo(round(x / step), round(y / step))
    )
    if (edge) {
      ctx.strokeStyle = color
      ctx.stroke()
    } else {
      ctx.fillStyle = color
      ctx.fill()
    }
  }
  return { rect, poly }
}

export function createPainter(home, front, tube, origin, backdrop, vistaRect) {
  const objects = front.getContext('2d'),
    output = tube.getContext('2d'),
    crt = surface(184, 156).getContext('2d')
  if (!objects || !output || !crt) throw new Error('Canvas 2D unavailable')
  const { rect, poly } = brush(objects, 2)
  const sky = brush(backdrop, 1)
  let current = -1,
    focusAt = 0,
    powerAt = 0
  let state = { sky: 3, season: 3, paused: false }
  function surface(w, h) {
    const node = document.createElement('canvas')
    node.width = w
    node.height = h
    return node
  }
  let seed = 22741
  function rand() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
  const flakes = Array.from({ length: 210 }, () => [
    rand() * 1340,
    rand() * 580,
    rand(),
    rand() * 6.283
  ])
  const shine = Array.from({ length: 64 }, () => [
    rand(),
    rand(),
    rand() * 6.283,
    rand()
  ])
  const sin = Math.sin,
    cos = Math.cos
  function train(x, y, night) {
    const { rect, poly } = sky
    for (let n = 0; n < 4; n++) {
      const a = x - n * 85
      const body = night ? '#4777a7' : '#914454',
        roof = night ? '#8cc4e7' : '#ffd49c'
      rect(a - 84, y - 4, 86, 4, '#241f40')
      rect(a - 82, y - 18, 82, 16, body)
      rect(a - 80, y - 20, 76, 3, roof)
      rect(a - 80, y - 15, 78, 8, '#282344')
      for (let i = 0; i < 8; i++)
        rect(
          a - 78 + i * 9,
          y - 14,
          6,
          5,
          night ? '#73e3ff' : '#ffe0a1',
          i === n ? 0.4 : 1
        )
      rect(a - 82, y - 6, 82, 2, night ? '#ff79af' : '#fa9467')
      rect(a - 66, y - 22, 18, 2, '#3c3552')
      rect(a - 20, y - 22, 10, 2, '#3c3552')
    }
    poly(
      [
        [x - 5, y - 18],
        [x + 3, y - 18],
        [x + 15, y - 5],
        [x + 13, y - 2],
        [x - 5, y - 2]
      ],
      night ? '#779ac5' : '#c66a56'
    )
    rect(x, y - 15, 6, 7, '#20203b')
    rect(x + 9, y - 8, 6, 4, '#fff6bd')
    poly(
      [
        [x + 14, y - 8],
        [x + 57, y - 13],
        [x + 55, y + 2],
        [x + 14, y - 4]
      ],
      '#fff6c3',
      0.18
    )
  }
  function flock(t, y, ink) {
    for (let i = 0; i < 6; i++) {
      const u = ((t * 43 + 689) % 1640) - 20 - 32 * i,
        v = y + sin(t * 1.6 + i) * 4 + (i % 3) * 10 - i * 2
      const flap = sin(t * 7.1 + i * 0.7) * 5
      sky.poly(
        [
          [u - 9, v - flap],
          [u - 5, v - 3],
          [u, v],
          [u + 5, v - 3],
          [u + 10, v - flap]
        ],
        ink,
        0.92,
        true
      )
    }
  }
  function airship(t) {
    const { rect } = sky
    const x = ((t * 41 + 774) % 1500) - 160,
      y = 141 + 5 * sin(t * 0.92)
    const blimp = [
      '    rr            nnnnnnnnn         ',
      '    rr         nnnwwwwwwwwwnnn      ',
      '    rrr     nnnwwwwwwwwwwwwwwwnn    ',
      '    rrrr  nnwwwwrrrrrrrrrwwwwwwwn   ',
      '     rrrnnwwwwrrrrrrrrrrrrrrwwwwwn  ',
      '  nnnnnnwwwwhhhhhhhhhhhhhhhhhhwwwwn ',
      '   nnnnnnhhhhhrrrrrrrrrrrrrrhhhhhn  ',
      '     rr nnnnhhhhhhhhhhhhhhhhhhhnn   ',
      '    rrr     nnnnhhhhhhhhhhhhnnn     ',
      '    rr          nnnnnnnnnnnn        ',
      '                nhnnnhnhnhn         ',
      '                 nrrrrrrrn          ',
      '                  nnnnnnn           '
    ]
    const pal = { r: '#e76539', w: '#fff7da', n: '#243355', h: '#b1c8d8' }
    blimp.forEach((line, j) => {
      for (let i = 0; i < line.length; i++)
        if (line[i] !== ' ') rect(x + 4 * i, y + 4 * j, 4, 4, pal[line[i]])
    })
    const prop = 5 + 11 * Math.abs(sin(9 * t))
    rect(x + 5, y + 23 - prop, 3, 2 * prop, '#fff5c9', 0.6)
    rect(x + 68, y + 48, 6, 3, '#ffe740', 0.5 + 0.48 * cos(t * 4))
  }
  function seasons(t, k) {
    const { rect, poly } = sky
    if (state.season === 0 || state.season === 2) {
      const pink = state.season === 0
      for (let n = 0; n < (pink ? 72 : 44); n++) {
        const [a, b, d, s] = flakes[n]
        const y = ((b + (24 + 47 * d) * t) % 560) - 32
        const x =
          ((a + 41 * t + 52 * sin(s + t * 1.22) + y * 0.42 + 94) % 1350) - 58
        const l = (pink ? 15 : 18) * (0.55 + 0.64 * d),
          dy = sin(2.1 * t + s) * l * 0.48,
          tilt = cos(3 * t + s) * l * 0.46
        const light = pink ? '#fff1ed' : d > 0.45 ? '#ffd676' : '#ff984c'
        const edge = pink ? '#fb78a5' : d > 0.45 ? '#e96322' : '#c63e16'
        poly(
          [
            [x - l * 0.6, y - dy],
            [x + l * 0.06, y - tilt],
            [x + l * 0.68, y + dy],
            [x, y + tilt]
          ],
          edge,
          0.93
        )
        rect(x - 0.24 * l, y - dy * 0.46, l * 0.51, 3.7, light, 0.96)
        if (pink)
          rect(x - 0.15 * l, y + tilt * 0.5, l * 0.37, 3.6, '#ffbbcf', 0.93)
        if (!pink) rect(x + 1, y + 1, 4, 2, '#ffa438')
      }
    } else if (state.season === 1 && k === 1) {
      for (const [a, b, d] of flakes) {
        const y = ((b + (290 + 415 * d) * t) % 570) - 32
        const x = ((a - y * 0.23 + 1390) % 1360) - 41
        poly(
          [
            [x, y],
            [x - 2 - d * 4, y + 9 + d * 13]
          ],
          '#b1dffe',
          0.2 + 0.41 * d,
          true
        )
      }
    } else if (state.season === 1 && k === 0) {
      for (const [a, b, s, j] of shine) {
        const x = 14 + a * 1150 + sin(s + t) * 16,
          y = 315 + b * 168 + cos(t * 0.8 + j * 27) * 11
        const glow = Math.max(0, sin(t * 2 + s))
        rect(x - 4, y - 4, 12, 12, '#ffe81f', glow * 0.22)
        rect(x, y, 4, 4, '#ffff99', glow)
      }
    } else if (state.season === 1) {
      flock(t, k === 2 ? 128 : 222, '#fffde7')
    } else if (state.season === 3) {
      for (const [a, b, d, s] of flakes) {
        const y = ((b + (15 + 46 * d) * t) % 552) - 18
        const x = ((a + 9 * t + 13 * sin(s + t * 1.15) + y * 0.18) % 1320) - 16
        const v = 1
        rect(
          x,
          y,
          d > 0.78 ? 5 : 2,
          d > 0.78 ? 5 : 2,
          '#ffffff',
          (0.5 + 0.45 * d) * v
        )
        if (d > 0.975) {
          rect(x - 2, y + 2, 9, 2, '#fffef1', 0.8 * v)
          rect(x + 2, y - 2, 2, 9, '#ffffff', 0.8 * v)
        }
      }
    }
  }
  // Coordinates are measured on the four 1276 × 502 landscapes. Keep reflections
  // off the sunset warehouses, the city embankments and the ice in the foreground.
  const water = [
    [451, 440, 605, 59],
    [37, 415, 1188, 82],
    [230, 390, 890, 56],
    [25, 389, 1205, 107]
  ]
  const cityLights = [
    [270, 358],
    [305, 357],
    [348, 359],
    [469, 357],
    [529, 355],
    [561, 353],
    [609, 357],
    [788, 357],
    [852, 353],
    [892, 355],
    [921, 358],
    [968, 357],
    [1004, 358]
  ]
  const stationLights = [
    [94, 347],
    [117, 349],
    [146, 349],
    [163, 347],
    [212, 349],
    [233, 349],
    [246, 349],
    [276, 345],
    [355, 349],
    [369, 348],
    [438, 350],
    [490, 351]
  ]
  const neon = [201, 224, 745, 942, 1095, 1142]
  const gold = [
    77, 125, 147, 267, 286, 469, 516, 609, 788, 892, 968, 1067, 1212
  ]
  function skyMotion(t) {
    backdrop.save()
    backdrop.scale(vistaRect[2] / 1276, vistaRect[3] / 502)
    backdrop.lineWidth = 2
    const { rect } = sky
    const k = state.sky
    if (k === 0) {
      train(((t * 110 + 639) % 1940) - 60, 374, false)
      flock(t, 148, '#402a49')
    } else if (k === 1) {
      // The train runs behind the buildings at both ends of the steel viaduct.
      backdrop.save()
      backdrop.beginPath()
      backdrop.rect(184, 286, 935, 26)
      backdrop.clip()
      train(((t * 153 + 584) % 1920) - 60, 311, true)
      backdrop.restore()
      rect(359, 8, 5, 4, '#ff7380', 0.57 + 0.42 * sin(3.4 * t))
      cityLights.forEach(([x, y], n) =>
        rect(x - 2, y - 1, 4, 2, '#fffcc1', Math.max(0, sin(2 * t + n)))
      )
    } else if (k === 2) {
      const pulse = Math.pow(0.5 + 0.5 * sin(t * 2.2), 4)
      rect(456, 81, 9, 4, '#fff6da', pulse)
      rect(459, 79, 2, 9, '#ffffff', pulse)
      stationLights.forEach(([x, y], n) =>
        rect(
          x - 2,
          y - 1,
          4,
          3,
          '#fff4b9',
          Math.max(0, cos(1.95 * t + n * 0.6))
        )
      )
    } else if (k === 3) {
      airship(t)
    }
    seasons(t, k)
    const [left, top, width, height] = water[k]
    for (const [a, b, phase, j] of shine) {
      let x = left + a * width
      const y = top + b * height
      let light = k === 0 ? (j > 0.5 ? '#ff9c62' : '#ffdf9c') : '#ffffff'
      if (k === 1) {
        const bands = j > 0.65 ? neon : gold
        x = j < 0.13 ? 366 : bands[Math.floor(a * bands.length)]
        light = j < 0.13 ? '#ff92bf' : j > 0.65 ? '#75defd' : '#ffdf9c'
      }
      const op = (1 + sin(t * (3 + j * 2) + phase)) * 0.29
      const size = 4 + 15 * j
      rect(x + sin(t + phase) * 6 - size / 2, y, size, 2, light, op)
    }
    backdrop.restore()
  }
  function wakeCat(t) {
    const blink = t % 3.3 > 3.12
    for (const [x, y] of [
      [257, 215],
      [280, 215]
    ]) {
      rect(x - 6, y - 2, 12, 6, '#1b1123')
      rect(x - 5, y, 10, blink ? 2 : 5, '#ffac4d')
      if (!blink) {
        rect(x - 3, y - 2, 6, 8, '#ffe388')
        rect(x, y - 2, 2, 7, '#322331')
        rect(x - 3, y - 1, 3, 2, '#fff7e4')
      }
    }
    const amount = state.paused ? 1 : Math.min(1, t * 4)
    const tail = state.paused ? 0.25 : sin(t * 2.2)
    for (let i = 0; i < 22; i++) {
      const p = i / 21
      const x = 116 - 43 * p + 23 * tail * p * p,
        y = 210 - 63 * amount * p + 20 * sin(3 * p)
      rect(x - 7, y - 2, 15 - 4 * p, 12, '#100e1b')
      rect(x - 7, y - 2, 3, 5, '#342234')
    }
    for (const [x, y, tick] of [
      [221, 144, 0.5],
      [313, 182, 0.1],
      [192, 116, -0.2]
    ]) {
      const k = state.paused ? 0.65 : (t * 0.78 + tick + 1) % 1
      const s = Math.max(0, round(4 * sin(k * Math.PI))),
        a = round(y - k * 28)
      rect(x - 1, a - 2 * s, 4, 4 * s + 2, '#ffd994', amount)
      rect(x - s * 2, a, 4 * s + 2, 3, '#fff6bc', amount)
    }
  }
  // Only the glass lights up. Sample the drawing once to follow the original ridgeline and wires.
  const glassShape = new Path2D(
    'M4 20Q4 9 14 9L167 6Q178 6 179 18L181 124Q181 142 169 143L16 153Q5 154 5 143Z'
  )
  const terrain = surface(184, 156),
    land = terrain.getContext('2d')
  const ridge = new Uint8Array(184)
  const relief = land.createImageData(184, 156)
  const beamMap = []
  const colors = {
    violet: [181, 87, 255],
    pink: [255, 59, 171],
    blue: [47, 197, 255]
  }
  const spectrum = [colors.violet, colors.pink, colors.violet, colors.blue]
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
  const skyTone = crt.createLinearGradient(0, 5, 0, 90)
  skyTone.addColorStop(0, '#100b34')
  skyTone.addColorStop(0.58, '#441264')
  skyTone.addColorStop(1, '#d337a0')
  const edgeTone = crt.createRadialGradient(90, 75, 48, 90, 75, 101)
  edgeTone.addColorStop(0, '#0d032500')
  edgeTone.addColorStop(0.78, '#0d032517')
  edgeTone.addColorStop(1, '#0d03258a')
  function prepareCrt() {
    const read = surface(184, 156).getContext('2d', {
      willReadFrequently: true
    })
    // The CRT is positioned in desk coordinates, but home is just the computer.
    const [left, top] = origin
    read.drawImage(home, 244 - left, 422 - top, 184, 156, 0, 0, 184, 156)
    const raw = read.getImageData(0, 0, 184, 156).data
    for (let x = 0; x < 184; x++) {
      ridge[x] = 83
      for (let y = 24; y < 91; y++) {
        const p = (y * 184 + x) * 4
        if (
          raw[p + 1] >= 96 &&
          raw[p + 2] >= 97 &&
          Math.min(raw[p + 1], raw[p + 2]) - raw[p] > 46
        ) {
          ridge[x] = y
          break
        }
      }
    }
    for (let x = 0; x < 184; x++) {
      const horizon = 97 - (9 * x) / 184
      const top = ridge[x] - 1
      for (let y = top; y < 156; y++) {
        const p = (y * 184 + x) * 4
        const light = Math.min(
          1,
          Math.max(0, (raw[p + 1] * 0.62 + raw[p + 2] * 0.38 - 48) / 151)
        )
        const wire = Math.pow(light, 0.86)
        const z =
          y < horizon
            ? (0.42 * (y - top)) / Math.max(1, horizon - top)
            : 0.42 + 0.58 * Math.sqrt((y - horizon) / 61)
        beamMap.push([
          p,
          wire,
          z + 0.016 * sin(x * 0.065),
          0.5 + 0.5 * cos((x - 90) * 0.021),
          y === top + 1
        ])
        relief.data[p + 3] = 255
      }
    }
  }
  function scanInk(t) {
    const u = (t * 0.58) % 4,
      v = u % 1,
      ratio = v * v * (3 - 2 * v)
    const a = spectrum[Math.floor(u)],
      b = spectrum[(Math.floor(u) + 1) % 4]
    return a.map((value, i) => value + (b[i] - value) * ratio)
  }
  function lightMesh(t) {
    const pixels = relief.data,
      [r, g, b] = scanInk(t)
    const lead = ((t * 0.52 + 0.12) % 1) * 1.24 - 0.12
    for (let i = 0; i < beamMap.length; i++) {
      const [p, wire, z, center, crest] = beamMap[i]
      const gap = lead - z
      const pulse = Math.max(0, 1 - Math.abs(gap) * 18)
      const trail = Math.max(0, 1 - Math.abs(gap) * (gap < 0 ? 12 : 5.4))
      const glow = trail * trail
      const glint = wire * pulse * 155 + glow * 16
      const level = wire * (0.84 + 0.39 * glow) + glow * 0.3
      const rim = crest ? 33 : 0
      pixels[p] = 14 + center * 10 + r * level + glint + rim
      pixels[p + 1] = 9 + g * level + glint + wire * 27 + rim
      pixels[p + 2] = 37 + center * 8 + b * level + glint + wire * 18 + rim
    }
    land.putImageData(relief, 0, 0)
  }
  function purpleSun(t) {
    const lift = 1 - Math.pow(1 - Math.min(1, t / 0.86), 3)
    const cx = 78,
      cy = round(46 + (1 - lift) * 48 + 2.2 * sin(t * 1.46)),
      radius = 34
    const halo = crt.createRadialGradient(cx, cy, 18, cx, cy, 77)
    halo.addColorStop(0, '#cb49ff90')
    halo.addColorStop(0.34, '#9812ed99')
    halo.addColorStop(1, '#a609eb00')
    crt.fillStyle = halo
    crt.fillRect(0, 0, 184, 105)
    const sun = crt.createLinearGradient(0, cy - radius, 0, cy + radius)
    sun.addColorStop(0, '#f9d4ff')
    sun.addColorStop(0.16, '#ec98ff')
    sun.addColorStop(0.43, '#c96dff')
    sun.addColorStop(0.72, '#ed52ff')
    sun.addColorStop(1, '#ff51b8')
    const drift = round(1.6 * sin(t * 2.24))
    for (let dy = -radius; dy < radius; dy++) {
      const s = dy - drift
      const gap =
        (s >= -11 && s < -9) ||
        (s >= -5 && s < -2) ||
        (s >= 2 && s < 5) ||
        (s >= 9 && s < 13) ||
        (s >= 17 && s < 22) ||
        s >= 26
      const w = round(Math.sqrt(radius * radius - (dy + 0.5) * (dy + 0.5)))
      crt.fillStyle = gap ? '#3b0b72b8' : sun
      crt.fillRect(cx - w, cy + dy, 2 * w, 1)
    }
  }
  function monitor(t) {
    const on = current === 0
    if (!on) {
      tube.classList.remove('powered')
      // The location's palette changes the casing, never the cyan phosphor.
      if (home && state.sky && !tube.classList.contains('standby')) {
        tube.classList.add('standby')
        crt.clearRect(0, 0, 184, 156)
        crt.save()
        crt.clip(glassShape)
        crt.drawImage(
          home,
          244 - origin[0],
          422 - origin[1],
          184,
          156,
          0,
          0,
          184,
          156
        )
        crt.restore()
        display()
      }
      return
    }
    if (!tube.classList.contains('powered')) {
      powerAt = state.paused ? t - 1.13 : t
      tube.classList.remove('standby')
      tube.classList.add('powered')
    }
    const time = Math.max(0, t - powerAt)
    crt.clearRect(0, 0, 184, 156)
    crt.save()
    crt.clip(glassShape)
    crt.fillStyle = skyTone
    crt.fillRect(0, 0, 184, 156)
    stars.forEach(([x, y], i) => {
      const glint = 0.5 + 0.5 * sin(1.9 * time + i * 2.73)
      crt.fillStyle = i % 3 === 0 ? '#f4a4ff' : '#ffcde9'
      crt.globalAlpha = 0.45 + glint * 0.55
      crt.fillRect(x, y, 2, 2)
      if (i % 4 === 1 && glint > 0.6) {
        crt.globalAlpha = (glint - 0.6) * 1.9
        crt.fillRect(x - 2, y, 6, 1)
        crt.fillRect(x, y - 2, 1, 6)
      }
    })
    crt.globalAlpha = 1
    purpleSun(time)
    lightMesh(time)
    crt.drawImage(terrain, 0, 0)
    crt.fillStyle = edgeTone
    crt.fillRect(0, 0, 184, 156)
    crt.fillStyle = '#18002d20'
    for (let y = 6; y < 156; y += 3) crt.fillRect(0, y, 184, 1)
    crt.restore()
    display()
  }
  function display() {
    output.clearRect(0, 0, tube.width, tube.height)
    output.drawImage(crt.canvas, 0, 0, tube.width, tube.height)
  }
  function turnLeaf(f) {
    const hold = state.paused,
      t = hold ? 0.45 : Math.floor((f % 3.6) * 16) / 16
    const u = Math.min(t / 1.32, 1),
      p = u * u * (3 - 2 * u),
      a = p * Math.PI
    const near = [1377, 734],
      far = [1311, 645]
    const lift = Math.sin(a)
    const at = (x, y) => {
      const curl = Math.sin(x * Math.PI) * lift
      const side = Math.cos(a) * x
      return [
        far[0] +
          (near[0] - far[0]) * y +
          (132 + (side > 0 ? 14 : 28) * y) * side -
          26 * x * lift -
          13 * curl,
        far[1] +
          (near[1] - far[1]) * y -
          (1 + 7 * y) * x -
          93 * x * lift -
          40 * curl -
          8 * Math.sin(x * Math.PI) -
          3 * side
      ]
    }
    const edge = (x, y, u, v, col, alpha) =>
      poly([at(x, y), at(u, v)], col, alpha, true)
    const side = hold ? 1 : Math.min(1, (1.65 - t) * 4)
    if (side > 0) {
      const outline = [far, near]
      for (let i = 1; i <= 16; i++) outline.push(at(i / 16, 1))
      for (let i = 16; i > 0; i--) outline.push(at(i / 16, 0))
      const page = state.sky === 1 ? '#ffe2a6' : '#fff6ce'
      poly(outline, page, 0.93 * side)
      poly([...outline, far], '#fffcce', side, true)
      for (let j = 0; j < 8; j++) {
        const v = 0.15 + j * 0.092
        for (let i = 2; i < (j % 4 === 3 ? 10 : 14); i++)
          edge(i / 16, v, (i + 1) / 16, v, '#8f4c37', side * 0.5)
      }
      edge(0.02, 0, 0.02, 1, '#904929', 0.71 * side)
      edge(0.01, 1, 0.98, 1, '#fff8c6', side)
    }
    const n = hold ? 1 : Math.min(1, Math.max(0, (t - 1.16) * 4))
    const y = hold ? 0 : Math.round(2 * Math.sin(f * 3)) * 2
    if (n > 0) {
      poly(
        [
          [1312, 656],
          [1355, 709],
          [1388, 754],
          [1391, 772],
          [1380, 766],
          [1374, 775],
          [1370, 757],
          [1339, 709]
        ],
        '#b2312f',
        0.93 * n
      )
      for (let k = 0; k < 3; k++) {
        const x = 1422 + 24 * k,
          top = 647 - 16 * k + y
        rect(x - 2, top - 6, 4, 14, '#fff3af', n)
        rect(x - 7, top, 14, 3, '#fff3af', n)
      }
    }
    objects.globalAlpha = 1
  }
  function accent(t) {
    if (current <= 0) return
    const f = t - focusAt
    if (current === 2) {
      wakeCat(f)
      objects.globalAlpha = 1
      return
    }
    if (current === 3) {
      turnLeaf(f)
      return
    }
    if (current === 1) {
      const route = [
        [801, 683],
        [854, 683],
        [853, 659],
        [803, 659]
      ]
      const phase = state.paused ? 1.3 : (f * 1.48) % 4,
        n = Math.floor(phase),
        u = Math.min(1, (phase - n) * 1.72)
      const a = route[n],
        b = route[(n + 1) % route.length],
        x = a[0] + (b[0] - a[0]) * u,
        y = a[1] + (b[1] - a[1]) * u
      const lift = 25 * 4 * u * (1 - u),
        top = y - lift
      for (let k = 0; k <= n; k++) {
        const [cx, cy] = route[k]
        poly(
          [
            [cx - 24, cy + 10],
            [cx - 21, cy - 9],
            [cx + 21, cy - 9],
            [cx + 24, cy + 10],
            [cx - 24, cy + 10]
          ],
          '#fee489',
          0.94,
          true
        )
      }
      rect(x - 10, y + 2, 23, 5, '#311412', 0.6)
      poly(
        [
          [x - 10, top],
          [x - 10, top - 6],
          [x - 4, top - 13],
          [x - 5, top - 20],
          [x + 5, top - 20],
          [x + 4, top - 13],
          [x + 10, top - 6],
          [x + 10, top]
        ],
        '#ffd257'
      )
      rect(x - 7, top - 27, 14, 12, '#ffac34')
      rect(x - 4, top - 28, 8, 3, '#fffbc2')
      rect(x - 8, top - 7, 14, 3, '#fff49b')
    }
    objects.globalAlpha = 1
  }
  tube.classList.remove('powered', 'standby')
  crt.clearRect(0, 0, 184, 156)
  if (home) prepareCrt()
  return {
    ridge,
    draw(t, focus, options) {
      const { enabled } = options
      if (focus >= 0 && enabled && !enabled(reactions[focus])) focus = -1
      if (!home && focus === 0) focus = -1
      if (current !== focus) {
        current = focus
        focusAt = t
      }
      state = options
      objects.clearRect(0, 0, 836, 471)
      if (backdrop && (!enabled || enabled('vista'))) skyMotion(t)
      monitor(t)
      accent(t)
    }
  }
}
