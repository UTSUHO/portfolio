// Both instruments use the same OS labels. Only the startup reel has frame numbers.
const { round } = Math
export function drawStatus(
  pen,
  osLogo,
  scene,
  { en, slot = 0, n, radius, alpha, ready = false }
) {
  if (alpha <= 0) return
  const { w, whole, palette, top, small, midX, midY } = scene
  const boot = n !== undefined
  const book = slot === 3
  const cyan = palette.line,
    fire = '#ff875e',
    cream = '#ffefcc'
  const sub = en
    ? boot
      ? 'studio'
      : ['graphics', 'games', 'collection', 'research'][slot]
    : boot
    ? '工作室'
    : ['工程与图形', '游戏设计', '猫的收藏', '论文工作'][slot]
  const cmd = boot
    ? 'boot /studio'
    : book
    ? 'open /papers'
    : 'open /works/' + ['graphics', 'games', 'collection'][slot]
  const actions = en
    ? boot
      ? ['Display check', 'Load scenery', 'Start studio']
      : ['Connect', 'Align grid', 'Load ' + sub]
    : boot
    ? ['检查显示器', '载入远景', '启动工作室']
    : ['识别入口', '校准网格', '载入' + sub]
  const line = boot
    ? n < 59
      ? 0
      : n < 152
      ? 1
      : n < 237
      ? 2
      : 3
    : ready
    ? 3
    : 2
  const frameId = boot
    ? 'FRAME ' + String(n + 1).padStart(3, '0') + ' / 250'
    : 'MODULE 0' + (slot + 1) + ' / 04'
  const text = (s, x, y, size, color = cyan, align = 'left', cn = false) => {
    pen.fillStyle = color
    pen.font =
      'bold ' +
      round(size) +
      'px ' +
      (cn
        ? 'Arial,"Microsoft YaHei","PingFang SC",sans-serif'
        : 'Consolas,"Courier New",monospace')
    pen.textAlign = align
    pen.textBaseline = 'middle'
    pen.fillText(s, round(x), round(y))
  }
  const pad = w * (!small && book ? 0.616 : 0.052)
  const rows = whole.h
  pen.save()
  pen.globalAlpha = alpha
  const bar = (x, y, length) => {
    pen.fillStyle = cyan + '80'
    pen.fillRect(x, y, length, 1)
    for (let k = 0; k <= 40; k++)
      pen.fillRect(round(x + (length * k) / 40), round(y), 1, k % 5 ? 3 : 7)
  }
  const prompt = (x, y, sz) => {
    text('> ', x, y, sz, fire)
    text(cmd, x + sz * 1.17, y, sz, cream)
    if (!boot || n % 39 < 28) {
      const right = pen.measureText(cmd).width + x + sz * 1.35
      pen.fillStyle = fire
      pen.fillRect(
        round(right),
        round(y - sz * 0.5),
        round(sz * 0.57),
        round(sz)
      )
    }
  }
  if (small) {
    const sz = Math.min(16, Math.max(12, w * 0.031))
    const mark = Math.min(4, w * 0.0076)
    osLogo(pad, top + rows * 0.065 - mark * 3.5, mark, cyan)
    text(frameId, w - pad, top + rows * 0.065, sz, cyan, 'right')
    bar(pad, top + rows * 0.77, w - pad * 2)
    prompt(pad, top + rows * 0.84, sz + 1)
    text(
      line === 3 ? '[ OK ]' : '[ >> ]',
      pad,
      top + rows * 0.923,
      sz + 1,
      line === 3 ? cyan : fire
    )
    text(
      line === 3 ? sub + (en ? ' ready' : '就绪') : actions[line],
      pad + sz * 4.85,
      top + rows * 0.923,
      sz + 2,
      cream,
      'left',
      true
    )
  } else {
    const size = Math.max(12, w * 0.0153),
      k = w / 1024
    const x = round(pad),
      y = round(top + rows * 0.48 - 151 * k)
    const mark = w * 0.0084
    pen.fillStyle = fire
    for (let j = 0; j < 4; j++) {
      const left = x + j * size * 0.68
      pen.beginPath()
      pen.moveTo(left, y + size * 0.42)
      pen.lineTo(left + size * 0.4, y - size * 0.42)
      pen.lineTo(left + size * 0.82, y - size * 0.42)
      pen.lineTo(left + size * 0.42, y + size * 0.42)
      pen.closePath()
      pen.fill()
    }
    text(boot ? 'SYSTEM BOOT' : 'MODULE LOAD', x + size * 3.45, y, size, cyan)
    osLogo(x, y + 36 * k, mark, cyan)
    const ruler = y + k * 126
    bar(x, ruler, w * 0.332)
    prompt(x, ruler + 39 * k, size * 1.11)
    for (let j = 0; j < 3; j++) {
      const yy = ruler + (94 + 38 * j) * k,
        done = j < line,
        active = j === line
      text(
        done ? '[ OK ]' : active ? '[ >> ]' : '[ -- ]',
        x,
        yy,
        size,
        done ? cyan : active ? fire : '#8c9da8'
      )
      text(
        actions[j],
        x + size * 5.13,
        yy,
        size * 1.1,
        active ? cream : done ? cyan : '#9cabb2',
        'left',
        true
      )
    }
    text(frameId, midX, midY + radius * 1.28, size * 0.92, cyan, 'center')
  }
  pen.restore()
}
