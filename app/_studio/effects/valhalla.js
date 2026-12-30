import { createTools } from './tools'

const { sin, cos, PI } = Math
const clamp = value => Math.max(0, Math.min(1, value))
const gold = '#ffc14c'
const ivory = '#fff4b6'

// The original panorama is centre-cropped in source pixels by saveVista.
// All coordinates here are local to that picture, underneath the window.
function makeFjord(ctx, [, , width, height]) {
  const { halo, gleam } = createTools(ctx)
  const w = Math.min(1817, Math.round((866 * width) / height))
  const h = Math.min(866, Math.round((1817 * height) / width))
  const veins = [
    [1392, 138],
    [1436, 213],
    [1339, 244],
    [1237, 298],
    [1154, 333]
  ]
  const falls = [
    [189, 560, 625],
    [221, 565, 617],
    [334, 409, 497],
    [352, 437, 506],
    [1157, 592, 685],
    [1324, 576, 641],
    [1445, 766, 801]
  ]
  return (time, wake, reading) => {
    ctx.save()
    ctx.scale(width / w, height / h)
    ctx.translate(-Math.floor((1817 - w) / 2), -Math.floor((866 - h) / 2))
    for (let i = 0; i < 33; i++) {
      const v = (i * 0.197 + time * 0.066) % 1
      const x = Math.round(
        320 + ((i * 271) % 1440) - 342 * v + 54 * sin(8 * v + i)
      )
      const y = Math.round(39 + 709 * v)
      ctx.globalAlpha = sin(v * PI) * 0.9
      ctx.fillStyle = i % 2 ? '#ffc657' : '#ffe6a6'
      ctx.fillRect(x, y, 5 + Math.abs(sin(i + time)) * 8, 5)
      ctx.fillRect(x + 3, y - 3, 5, 4)
    }
    ctx.fillStyle = '#efffff'
    for (const [x, top, bottom] of falls) {
      const v = (time * 1.3 + x * 0.031) % 1
      ctx.globalAlpha = 0.72 * sin(PI * v)
      ctx.fillRect(x, Math.round(top + (bottom - top - 15) * v), 3, 15)
    }
    // Keep the glints on the gold reflections between the longships.
    for (let i = 0; i < 22; i++) {
      const pulse = sin(time * 2.5 + i) ** 4
      ctx.globalAlpha = pulse * 0.8
      ctx.fillRect(
        (i % 2 ? 574 : 902) + ((i * 59) % 135),
        728 + ((i * 73) % 129),
        30 * pulse,
        3
      )
    }
    if (wake || reading) {
      ctx.globalAlpha = reading ? 1 : wake
      halo(1350, 183, 246, '#ffbd4c69')
      if (wake) {
        for (const [x, y] of veins) {
          const pulse = 0.5 + 0.5 * cos(time * 3 + x)
          ctx.globalAlpha = wake * (0.6 + 0.4 * pulse)
          gleam(x, y, 10 + 10 * pulse, ivory)
        }
      }
    }
    ctx.restore()
  }
}

// Lift the first raven from the games layer. The notch above the board
// reveals the current vista, so the sky and its animation stay continuous.
function makeRaven(ctx, { image, layer, rect }) {
  const [left, top, width, height] = rect
  const x1 = (100 * (672 - left)) / width + '%'
  const x2 = (100 * (731 - left)) / width + '%'
  const edge = (100 * (582 - top)) / height + '%'
  const notch = `polygon(0 0,${x1} 0,${x1} ${edge},${x2} ${edge},${x2} 0,100% 0,100% 100%,0 100%)`
  let clipped = Boolean(layer?.style.clipPath)
  const raven = new Path2D(
    'M674 596L681 589 684 582V558H729V582H718L717 586 715 590 711 592 721 595 724 598 724 605 721 608 716 610 706 612 695 612 686 610 680 608 678 606 678 601 681 597 685 596Z'
  )
  return amount => {
    if (!image || !layer) return
    const moving = amount > 0 && image.complete && image.naturalWidth > 0
    if (moving !== clipped) {
      layer.style.clipPath = moving ? notch : ''
      clipped = moving
    }
    if (!moving) return
    const p = amount * amount * (3 - 2 * amount),
      lift = 15 * sin(PI * p)
    const x = 700 - 12 * p,
      y = 605 + 49 * p,
      k = 1 + 0.088 * p
    const sx = image.naturalWidth / width,
      sy = image.naturalHeight / height
    function patch(a, b, w, h, u, v, dw, dh) {
      ctx.drawImage(
        image,
        (a - left) * sx,
        (b - top) * sy,
        w * sx,
        h * sy,
        u,
        v,
        dw,
        dh
      )
    }
    ctx.save()
    // Restore the rail and a matching wood square from the next rank.
    patch(623, 582, 43, 13, 671, 582, 61, 13)
    patch(622, 618, 45, 20, 676, 595, 52, 21)
    ctx.strokeStyle = '#ecae54'
    ctx.lineWidth = 2.4
    ctx.beginPath()
    ctx.moveTo(668, 594)
    ctx.lineTo(735, 594)
    for (const a of [678, 728]) {
      ctx.moveTo(a, 594)
      ctx.lineTo(a - 4, 617)
    }
    ctx.stroke()
    ctx.fillStyle = 'rgba(18,7,19,' + (0.65 - 0.019 * lift) + ')'
    ctx.beginPath()
    ctx.ellipse(x + 4, y + 2, 29 * k + lift * 0.18, 8 * k, 0, 0, PI * 2)
    ctx.fill()
    ctx.translate(Math.round(x), Math.round(y - lift))
    ctx.scale(k, k)
    ctx.translate(-700, -605)
    ctx.clip(raven)
    patch(673, 558, 56, 55, 673, 558, 56, 55)
    ctx.restore()
  }
}

export function createValhalla(ctx, backdrop, vistaRect, board) {
  const { line, ring, halo, gleam } = createTools(ctx)
  const fjord = makeFjord(backdrop, vistaRect)
  const raven = makeRaven(ctx, board)
  let slide = 0,
    previousTick = 0

  // The eight staves are hand-drawn. Fit their width, reach and sideways
  // drift individually, keeping the origin fixed at the centre of the rune.
  const staves = [
    [15, 86, 0],
    [13, 82, -1.5],
    [15, 80, 0],
    [13, 84, 2],
    [18, 88, -0.5],
    [13, 83, -1.5],
    [17, 82, 1.5],
    [13, 85, 2]
  ]
  const stave = new Path2D('M0 0V-88M-10 -51H10M-10 -60H10M-15 -86V-70H15V-86')
  const cracks = new Path2D(
    'M232 468L231 453 224 436 233 422 234 408 240 401M286 449L290 438 295 433 295 422M109 730L111 692 104 675 107 664 117 640 129 625M80 651L91 647 95 628 103 623 105 595'
  )

  function runes(time, wake) {
    const open = clamp(time * 3.6),
      beat = (sin(time * 3) + 1) / 2
    ctx.save()
    ctx.globalAlpha = open
    halo(273, 563, 108 + 14 * beat, '#eb84166b')
    ctx.save()
    ctx.translate(273, 563)
    ctx.shadowColor = '#ff851c'
    ctx.shadowBlur = 5
    ctx.lineWidth = 5.5
    for (let i = 0; i < staves.length; i++) {
      const phase = clamp((time - i * 0.055) * 2.9)
      if (!phase) continue
      const [width, length, offset] = staves[i]
      const angle = (i * PI) / 4
      ctx.save()
      ctx.rotate(angle)
      ctx.transform(width / 15, 0, -offset / 86, length / 86, 0, 0)
      ctx.beginPath()
      ctx.rect(-24, -95 * phase, 48, 95 * phase)
      ctx.clip()
      const pulse = cos(time * 1.4 - angle)
      ctx.strokeStyle = pulse > 0.45 ? ivory : gold
      ctx.globalAlpha = open * (0.9 + 0.1 * pulse)
      ctx.stroke(stave)
      ctx.restore()
      if (phase < 1)
        gleam(
          length * phase * sin(angle),
          -length * phase * cos(angle),
          10,
          ivory
        )
    }
    ring(0, 0, 16, 16, ivory, 4)
    halo(0, 0, 28 + beat * 6, '#ffedbada')
    gleam(0, 0, 7, ivory)
    ctx.restore()
    ctx.globalAlpha = open * (0.56 + 0.32 * beat)
    ctx.strokeStyle = '#ffd36e'
    ctx.lineWidth = 3
    ctx.stroke(cracks)
    ctx.globalAlpha = wake
    for (const [x, y] of [
      [196, 639],
      [340, 648]
    ]) {
      halo(x, y, 22 + 6 * beat, '#ff8f1aa6')
      gleam(x, y, 5 + 2 * beat, '#ffed96')
    }
    for (let j = 0; j < 28; j++) {
      const v = (time * (0.32 + (j % 4) * 0.075) + j * 0.37) % 1
      const x = 139 + ((j * 127) % 246) + sin(5 * v + j) * 19,
        y = 680 - ((j * 49) % 180) - 170 * v
      ctx.globalAlpha = wake * sin(PI * v)
      ctx.fillStyle = j % 3 ? '#f6b64d' : '#ffedaf'
      ctx.fillRect(Math.round(x), Math.round(y), j % 3 ? 3 : 5, 5)
    }
    ctx.restore()
  }

  function kingsTable(time, still) {
    const hit = still ? 1 : clamp(1 - Math.abs(time - 0.78) / 0.28)
    const focus = clamp(time * 3.5)
    ctx.save()
    ctx.globalAlpha = focus
    halo(800, 601, 43 + 14 * hit, '#ffb124c9')
    gleam(800, 590, 8 + 6 * hit, ivory)
    ctx.globalAlpha = (0.77 + 0.23 * sin(time * 2.9)) * focus
    for (const [x, y] of [
      [591, 606],
      [1001, 605],
      [532, 766],
      [1054, 766]
    ]) {
      const r = y > 700 ? 30 : 23
      halo(x, y, r + 9, '#ffb92ebe')
      line(
        [
          [x - r, y],
          [x, y - r * 0.36],
          [x + r, y],
          [x, y + r * 0.36],
          [x - r, y]
        ],
        '#fff0a1',
        2.5
      )
    }
    ctx.globalAlpha = focus * (0.75 + 0.24 * sin(time * 3))
    line(
      [
        [666, 640],
        [718, 640],
        [713, 665],
        [661, 665],
        [666, 640]
      ],
      '#91eeff',
      3
    )
    ctx.restore()
    raven(slide)
    ctx.save()
    if (hit > 0) {
      ctx.globalAlpha = hit
      const growth = still ? 7 : Math.max(0, time - 0.7) * 130
      ring(688, 655, 27 + growth, 7 + growth * 0.32, '#bcffff', 3)
    }
    if (slide === 1) {
      ctx.globalAlpha = focus
      halo(706, 607, 10, '#68faffba')
      gleam(706, 607, 4, '#d8ffff')
    }
    ctx.restore()
  }

  function brazier(time) {
    ctx.save()
    halo(1537, 405, 102 + 6 * sin(time * 3.5), '#ff8e2872')
    for (let i = 0; i < 21; i++) {
      const v = (time * 0.45 + i * 0.147) % 1
      ctx.globalAlpha = 1 - v
      const x = 1447 + ((i * 47) % 174) + 15 * sin(4 * v + i)
      ctx.fillStyle = i % 3 ? '#ffc548' : '#fff8bb'
      ctx.fillRect(Math.round(x), Math.round(423 - 161 * v), 3, 4 + 5 * v)
    }
    ctx.restore()
  }

  function cat(time) {
    const open = clamp(time * 4)
    ctx.save()
    ctx.globalAlpha = open
    halo(258, 283, 28 + 4 * sin(time * 3), '#ffae33ae')
    ring(258, 283, 10, 11, gold, 2)
    gleam(258 + 10 * cos(time * 2), 283 + 11 * sin(time * 2), 6, ivory)
    ctx.translate(278, 263)
    ctx.rotate(0.37)
    ctx.fillStyle = gold
    ctx.beginPath()
    ctx.ellipse(0, 0, 5, open * 2.6, 0, 0, PI * 2)
    ctx.fill()
    ctx.fillStyle = '#191526'
    ctx.fillRect(-1, -3, 2, 6)
    ctx.restore()
  }

  const branches = [
    [1424, 663],
    [1439, 638],
    [1412, 618],
    [1389, 598],
    [1396, 584],
    [1434, 577],
    [1476, 603]
  ]
  function book(time) {
    ctx.save()
    branches.forEach(([x, y], i) => {
      ctx.globalAlpha = 0.5 + 0.5 * sin(time * 3 - i * 0.5)
      gleam(x, y, 9, '#fffbe0')
    })
    ctx.restore()
  }

  return function draw({ time, hoverTime, active, still, enabled }) {
    const progress = still ? 1.13 : hoverTime
    const focus = active && enabled(active) ? active : null
    const wake = focus === 'engineering' ? clamp((progress - 0.37) * 3.4) : 0
    if (enabled('vista')) fjord(time, wake, focus === 'papers')
    if (enabled('lamp')) brazier(time)
    if (focus === 'engineering') runes(progress, wake)
    if (focus === 'cat') cat(progress)
    if (focus === 'papers') book(progress)
    const dt = Math.min(0.08, Math.max(0, time - previousTick))
    previousTick = time
    const playing = focus === 'games'
    if (still || !enabled('games')) slide = Number(playing)
    else if (!playing) slide = clamp(slide - dt / 0.32)
    else if (progress > 0.14) slide = clamp(slide + dt / 0.58)
    if (playing) kingsTable(progress, still)
    else raven(slide)
  }
}
