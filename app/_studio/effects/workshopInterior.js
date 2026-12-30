// The workshop study uses a 540 × 304 pixel grid over its 1672 × 941 plates.
const palettes = {
  summit: ['#142234', '#30516d', '#6c98b6', '#b8ecfd', '#f9faff'],
  harbor: ['#1a2034', '#2a3f50', '#b14a26', '#fc9335', '#ffedb1'],
  city: ['#151427', '#392353', '#8647a1', '#ff78ce', '#78fffa']
}

function room(rect, theme, [ink, shade, main, color, hi]) {
  // The little framed print above the cat echoes the scene outside.
  rect(87, 22, 17, 1, ink)
  rect(88, 23, 15, 6, shade)
  rect(88, 29, 15, 7, main)
  rect(88, 36, 15, 6, color)
  if (theme === 'summit') {
    for (let i = 0; i < 15; i++) {
      const rise = Math.abs(i - 8)
      rect(88 + i, 29 + rise, 1, 7, shade)
      rect(88 + i, 28 + rise, 1, 3, hi)
    }
  } else if (theme === 'harbor') {
    rect(94, 26, 3, 9, hi)
    rect(95, 25, 1, 2, hi)
    rect(93, 32, 1, 5, ink)
    rect(97, 32, 1, 5, ink)
    rect(95, 36, 1, 4, hi)
  } else {
    for (let x = 88; x < 103; x++) {
      rect(x, 29 + Math.round(4 * Math.cos(x * 2.4)), 1, 13, shade)
      rect(x, 34 + Math.round(3 * Math.cos(x)), 1, 1, hi)
    }
    rect(1, 77, 70, 1, '#f65bdd')
    rect(1, 78, 70, 1, '#ff90ed66')
    rect(110, 7, 1, 119, hi)
  }
  rect(88, 41, 15, 2, ink)
  for (let x = 26; x < 71; x += 12) {
    rect(x, 79, 7, 1, color)
    rect(x + 1, 80, 5, 1, shade)
  }
}

function frame(rect, theme, [ink, shade, main, color, hi]) {
  const half = { summit: 11, harbor: 12, city: 7 }[theme]
  const left = 415 - half
  rect(left, 0, half * 2, 167, ink)
  rect(left + 2, 0, half - 1, 167, shade)
  rect(415 + half - 2, 0, 1, 167, main)
  for (let y = 5; y < 167; y += 31) {
    const height = Math.min(17, 167 - y)
    rect(left + 3, y, half - 3, height, ink)
    rect(left + 4, y + 1, half - 5, height - 2, main)
    rect(left + 4, y + 1, half - 5, 1, color)
    rect(left + 4, y + 3, 1, 1, hi)
    if (height < 17) break
    rect(left + 4, y + 14, 1, 1, ink)
    if (theme === 'harbor') {
      for (let k = 0; k < 4; k++) rect(411, 8 + y + 2 * k, 4, 1, ink)
    } else if (theme === 'city') {
      rect(416, y + 3, 1, 20, hi)
      rect(417, y + 3, 1, 20, '#32ffff55')
    }
  }
  if (theme === 'harbor') {
    for (let i = 0; i < 9; i++) {
      rect(426, 13 + i, 11 - i, 1, ink)
      if (i < 8) {
        rect(426, 13 + i, 8 - i, 1, shade)
        rect(395 + i, 13 + i, 8 - i, 1, ink)
      }
      if (i < 7) rect(397 + i, 13 + i, 7 - i, 1, shade)
    }
    rect(417, 39, 4, 13, ink)
    rect(418, 40, 2, 9, color)
    rect(418, 40, 1, 6, hi)
    rect(426, 166, 78, 2, ink)
  } else if (theme === 'city') {
    rect(413, 0, 1, 162, '#37edfd')
    rect(423, 1, 117, 2, color)
    rect(424, 163, 116, 1, hi)
    rect(202, 163, 150, 1, hi)
  }

  // Flowers and the book stacks are baked into the sill. The articulated
  // lamp, by contrast, is drawn on top and can be removed independently.
  for (let x = 201; x < 540; x++) {
    if (x > 346 && x < 393) continue
    if (theme === 'summit') {
      const h = 1 + Math.floor(1.6 + Math.sin(x * 0.13) + Math.cos(x * 0.3))
      rect(x, 165 - h, 1, h + 1, '#c0e1f6')
      rect(x, 164 - h, 1, 1, '#eefaff')
    }
    if (x < 215 || (x >= 393 && x < 453) || x >= 505) continue
    rect(x, 168, 1, 1, ink)
    rect(x, 169, 1, 1, x % 22 ? main : hi)
    if (theme === 'harbor' && x % 36 < 3) rect(x, 170, 1, 2, color)
  }
}

function desk(rect, theme, [ink, shade, , color, hi]) {
  // Leave the chair back clear of the trim on the desk edge.
  for (const [a, b] of [
    [0, 175],
    [300, 540]
  ]) {
    rect(a, 262, b - a, 4, ink)
    rect(a, 263, b - a, 1, color)
    rect(a, 264, b - a, 1, shade)
    for (let x = a + 8; x < b - 10; x += 52) {
      rect(x, 267, 2, 2, ink)
      rect(x, 267, 1, 1, hi)
    }
    if (theme === 'harbor') {
      for (let x = a + 5; x < b - 16; x += 83) {
        for (let i = 0; i < 5; i++)
          for (let y = 0; y < 3; y++)
            rect(x + 4 * i - y, 263 + y, 2, 1, i % 2 ? ink : color)
      }
    } else if (theme === 'city') {
      rect(a, 260, b - a, 1, hi)
      rect(a, 261, b - a, 1, '#47efed90')
      rect(a, 258, b - a, 2, '#47efed39')
    }
  }
  if (theme === 'harbor') return
  for (let x = 3; x < 537; x += 11)
    if (x < 180 || x > 316) rect(x, 254, 1, x % 3 ? 2 : 4, hi + '8c')
  for (let x = 22; x < 530; x += 103) rect(x, 250, 17, 1, hi + '81')
}

function lamp(rect, theme, [, shade, , , hi]) {
  for (let i = 0; i < 3; i++) rect(481 + i * 3, 208, 2, 2, i === 1 ? hi : shade)
}

const layers = { room, frame, desk, lamp }

export function drawWorkshopInterior(ctx, theme, slot) {
  const palette = palettes[theme]
  const paint = layers[slot]
  if (!palette || !paint) return
  const rect = (x, y, width, height, color) => {
    ctx.fillStyle = color
    ctx.fillRect(x, y, width, height)
  }
  ctx.save()
  paint(rect, theme, palette)
  ctx.restore()
}
