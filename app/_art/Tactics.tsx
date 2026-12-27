import { memo } from 'react'
import { group, element, engrave } from './engraving'
import type { Locale } from '@/lib/locale'

export const Tactics = memo(function Tactics({
  ranged: route,
  lang
}: {
  ranged: boolean
  lang: Locale
}) {
  const tiles = group(),
    units = group(),
    at = (c: number, r: number) => [60 + 45 * c, 105 + 36 * r + 18 * (c % 2)]
  const path = (
    group: ReturnType<typeof element>,
    d: string,
    fill: string,
    stroke = 'none',
    width = 1
  ) => element('path', { d, fill, stroke, strokeWidth: width }, group)
  const trace = route ? '#9deaff' : '#ffda82',
    edge = element('g', {}, tiles)
  for (let r = 0; r < 7; r++)
    for (let c = 0; c < 9; c++) {
      if (Math.abs(c - 4) + Math.abs(r - 3) > 5 || (r === 6 && c % 2)) continue
      const [x, y] = at(c, r),
        p = 'M' + (x - 30) + ' ' + y
      const i = c - 2,
        on = i >= 0 && i < 4 && r === 4 - Math.ceil(i / 2)
      path(edge, p + 'v12l15 18h30l15-18v-12', '#765233', '#d3a769', 1.3)
      path(
        tiles,
        p + 'l15-18h30l15 18-15 18h-30Z',
        on && !route
          ? 'url(#rei-tileGold)'
          : on
          ? '#285575'
          : ['#275355', '#39666a', '#326061'][(c * 7 + r * 5) % 3],
        on ? trace : '#19373e',
        1.6
      )
    }
  const gate = element(
    'g',
    {
      transform: 'translate(240 106)',
      stroke: '#25333a',
      strokeLinejoin: 'round',
      strokeWidth: 2
    },
    units
  )
  element(
    'path',
    { d: 'M-83 33L0 0 83 33V-11L0-44-83-11Z', fill: '#ba834f' },
    gate
  )
  element(
    'path',
    {
      d: 'M-28 10V-54H-16V-45H-7V-54H7V-45H16V-54H28V10L15 14V-10Q0-33-15-10V14Z',
      fill: '#f8d295'
    },
    gate
  )
  element('path', { d: 'M-14 10V-10Q0-32 14-10V10Z', fill: '#182c35' }, gate)
  for (const d of [-1, 1]) {
    const t = element('g', { transform: 'scale(' + d + ' 1)' }, gate)
    element(
      'path',
      { d: 'M50 27V-22H79V39ZM47-21 64-57 83-21Z', fill: '#d7a461' },
      t
    )
    element(
      'path',
      { d: 'M60 2V-13H68V2ZM32-18l13 6V9l-7 4-6-10Z', fill: '#aa4337' },
      t
    )
    element('path', { d: 'M64-55v-21l26 6-26 7', fill: '#bd4833' }, t)
  }
  for (const [c, r] of [
    [1, 1],
    [0, 3],
    [1, 4],
    [2, 0],
    [6, 0],
    [7, 1],
    [8, 3],
    [7, 4],
    [6, 5],
    [5, 5],
    [2, 6]
  ]) {
    const [x, y] = at(c, r)
    for (const t of [-1, 1]) {
      const pine = element(
        'g',
        {
          transform:
            'translate(' +
            (x + t * 10) +
            ' ' +
            (y + t * 5) +
            ') scale(' +
            (t < 0 ? 0.97 : 0.78) +
            ')'
        },
        units
      )
      path(pine, 'M0 0v-16', 'none', '#aa7744', 6)
      path(
        pine,
        'M0-65-15-39h7l-11 17h8l-11 13h44L11-22h8L8-39h7Z',
        '#1a4143',
        '#c7ae73',
        1.6
      )
      path(pine, 'M0-62 12-41H5L16-24H8L19-11H0Z', '#38755e')
    }
  }
  const [a, b] = at(2, 4),
    [x, y] = at(6, 2)
  element(
    'ellipse',
    {
      cx: a,
      cy: b,
      rx: 19,
      ry: 10,
      fill: 'none',
      stroke: trace,
      strokeWidth: 3
    },
    units
  )
  element(
    'path',
    {
      d: 'M' + a + ' ' + b + 'l180-72',
      stroke: route ? trace : '#803d2c',
      strokeWidth: 5,
      strokeDasharray: route ? '15 6' : '5 7'
    },
    units
  )
  for (const [c, r, red] of [
    [2, 2, 1],
    [6, 2, 1],
    [4, 5, 0],
    route ? [2, 4, 0] : [5, 2, 0]
  ]) {
    const [u, v] = at(c, r)
    element(
      'use',
      {
        href: '#rei-chess',
        transform: 'translate(' + u + ' ' + v + ')',
        fill: red ? 'url(#rei-pawnRed)' : 'url(#rei-pawnGold)'
      },
      units
    )
  }
  path(
    units,
    'M' + (x - 12) + ' ' + (y - 85) + 'l12 12 12-12',
    'none',
    '#ff694c',
    6
  )
  const label =
    lang === 'zh'
      ? route
        ? '冰针术，留在原地，攻击四格外的守卫'
        : '强击，沿金色六边格前进三格，贴近守卫出手'
      : route
      ? 'Ice Needle hits the guard four hexes away without moving.'
      : 'Move three gold hexes to land Power Strike next to the guard.'
  return (
    <svg viewBox="8 16 464 352" role="img" aria-label={label}>
      <defs>
        <linearGradient id="rei-tileGold" x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#ffedaf" />
          <stop offset="1" stopColor="#c88941" />
        </linearGradient>
        <linearGradient id="rei-pawnGold">
          <stop stopColor="#df9e43" />
          <stop offset=".32" stopColor="#fff4c4" />
          <stop offset=".65" stopColor="#f9d78e" />
          <stop offset="1" stopColor="#925320" />
        </linearGradient>
        <linearGradient id="rei-pawnRed">
          <stop stopColor="#b33c2f" />
          <stop offset=".32" stopColor="#ff8565" />
          <stop offset=".74" stopColor="#cd5548" />
          <stop offset="1" stopColor="#64232e" />
        </linearGradient>
        <g id="rei-chess" stroke="#32241f" strokeWidth="1.7">
          <ellipse
            fill="#101920"
            opacity=".55"
            cx="3"
            cy="-1"
            rx="23"
            ry="10"
            stroke="none"
          />
          <path d="M-16-6V-12Q-15-17-10-18L-6-37C-10-39-9-43-6-44H6C9-43 10-39 6-37L10-18Q15-17 16-12V-6C13 2-13 2-16-6Z" />
          <path
            d="M-16-12Q0-5 16-12M-10-18Q0-14 10-18M-8-39Q0-36 8-39"
            fill="none"
          />
          <circle cx="0" cy="-52" r="11" />
        </g>
      </defs>
      <g className="squares">{engrave(tiles)}</g>
      <g className="march">{engrave(units)}</g>
    </svg>
  )
})
