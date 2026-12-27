import { memo, useId } from 'react'
import { Systems } from './Systems'
import type { Locale } from '@/lib/locale'
import { group, element, engrave } from './engraving'

const cos = (a: number) => Number(Math.cos(a).toFixed(7))
const sin = (a: number) => Number(Math.sin(a).toFixed(7))

function plan(i: number, marker: number, accent: string, hatchId: string) {
  const surface = group()
  const pen = 'currentColor',
    red = accent,
    dark = 'var(--display)',
    hatch = 'url(#' + hatchId + ')'
  const path = (d, opts = {}) => element('path', { d, ...opts }, surface)
  const ring = (cx, cy, rx, ry, fill = 'none', stroke = pen) =>
    element('ellipse', { cx, cy, rx, ry, fill, stroke }, surface)
  if (i === 0) {
    for (const [y, r, depth] of [
      [249, 134, 31],
      [187, 76, 59],
      [129, 104, 31]
    ]) {
      const ry = r * 0.393
      path(
        'M' +
          (240 - r) +
          ' ' +
          y +
          'v' +
          depth +
          ' a' +
          r +
          ' ' +
          ry +
          ' 0 0 0 ' +
          r * 2 +
          ' 0v-' +
          depth,
        { fill: dark }
      )
      for (let j = 0; j <= 26; j++) {
        const x = 240 + r * cos((j * Math.PI) / 26),
          v = y + ry * sin((j * Math.PI) / 26)
        path('M' + x + ' ' + v + 'v' + depth, {
          strokeWidth: 0.75,
          opacity: 0.64
        })
      }
      ring(240, y, r, ry, dark)
      ring(240, y, r * 0.92, ry * 0.92)
      for (let j = 0; j < 8; j++) {
        const a = (j + 0.43) * Math.PI * 0.25
        if (y !== 187)
          ring(
            240 + r * 0.78 * cos(a),
            y + ry * 0.78 * sin(a),
            r * 0.064,
            r * 0.03,
            dark
          )
      }
      ring(240, y, r * 0.58, ry * 0.58, hatch)
      ring(240, y, r * 0.42, ry * 0.42, dark)
    }
    path(
      'M240 72V320M100 257H62M135 129H62M74 129V257M68 135 80 123M68 263 80 251',
      { strokeDasharray: '10 4 2 4' }
    )
    const [fill, leader, x, y, ey] = [
      [
        'M282 134 342 136A104 41 0 0 1 302 162L266 142A44 17 0 0 0 282 134Z',
        'M308 147 368 85H435',
        308,
        147,
        85
      ],
      [
        'M171 179 Q177 190 189 193V268Q178 262 171 258Z',
        'M181 216 86 190H29',
        181,
        216,
        190
      ],
      [
        'M300 295Q342 288 360 272V304Q339 321 300 326Z',
        'M332 302 382 331H435',
        332,
        302,
        331
      ]
    ][marker] as [string, string, number, number, number]
    path(fill, { fill: red, opacity: 0.76, stroke: red })
    path(leader, { stroke: red, strokeWidth: 2 })
    ring(x, y, 4, 4, red, red)
    ;[0, 8, 16].forEach(dx =>
      path('M' + ((marker === 1 ? 31 : 417) + dx) + ' ' + (ey - 6) + 'v12', {
        stroke: red
      })
    )
  } else if (i === 1) {
    ;[116, 60, 4].forEach((dy, j) => {
      const base = 67 + dy
      path('M85 ' + (base + 54) + 'l159 -60 152 60v18l-152 60 -159 -60Z', {
        fill: dark
      })
      path(
        'M85 ' + (base + 54) + 'l159 60 152 -60 M244 ' + (base + 114) + 'v18'
      )
      for (let b = 0; b < 11; b++)
        path('M' + (98 + b * 8) + ' ' + (base + 65 + b * 3) + 'v6', {
          stroke: j === 2 - marker ? red : pen
        })
      if (j === 2 - marker)
        path('M85 ' + (base + 54) + 'l159 -60 152 60 -152 60Z', {
          stroke: red,
          fill: red,
          fillOpacity: 0.17,
          strokeWidth: 2.45
        })
      if (j === 2) {
        const nodes = [
          [240, 91],
          [162, 123],
          [314, 123],
          [240, 151],
          [240, 122]
        ]
        path('M240 91 162 123 240 151 314 123Z M240 91V151M162 123H314', {
          stroke: red
        })
        nodes.forEach(([x, y], n) =>
          ring(x, y, n === 4 ? 15 : 8, n === 4 ? 8 : 4, n === 4 ? red : dark)
        )
      }
    })
  } else if (i === 2) {
    const active = j => (marker === j ? red : pen)
    const draw = (j, d, extra = {}) =>
      path(d, {
        stroke: active(j),
        strokeWidth: j === marker ? 2.7 : 1.55,
        ...extra
      })
    const body = (j, d) => draw(j, d, { fill: dark })
    const lit = (j, d) =>
      draw(j, d, {
        fill: j === marker ? red : hatch,
        fillOpacity: j === marker ? 0.32 : 0.68
      })
    const wire = (j, d) =>
      draw(j, d, {
        strokeDasharray: j === marker ? 'none' : '5 5',
        strokeWidth: j === marker ? 3 : 1.6
      })
    const x0 = 152,
      x1 = 329
    wire(0, 'M87 198V229L173 271M100 192V223L181 263')
    wire(1, 'M240 128V229')
    wire(2, 'M394 197V227L304 272')
    draw(0, 'M118 235L130 237L124 227M131 244L119 242L124 253')
    draw(1, 'M231 178L240 168L249 178')
    draw(2, 'M361 236L371 238L366 248')
    // The Windows terminal, the direct shell and the temporary container.
    body(0, 'M36 189 95 161 149 185 89 215 36 190ZM66 180V153H120V184L93 197Z')
    body(0, 'M33 89 69 72 147 105V169L113 187 33 153Z')
    draw(0, 'M33 89 113 123 147 105M113 123V187')
    lit(0, 'M41 102 104 129V169L41 143Z')
    draw(0, 'M55 121 64 133 55 137M70 143 83 149M89 169 98 173', {
      strokeWidth: 3
    })
    for (let j = 0; j < 5; j++)
      draw(0, 'M' + (119 + 5 * j) + ' ' + (129 - 2.4 * j) + 'v24', {
        strokeWidth: 1.5
      })
    body(1, 'M177 69 240 42 303 70V131L240 159 177 131Z')
    draw(1, 'M177 69 240 96 303 70 M240 96V159')
    lit(1, 'M187 69 240 47 293 70 240 92Z')
    draw(1, 'M192 92 207 112 192 119M211 127 229 135', { strokeWidth: 4 })
    for (let j = 0; j < 4; j++)
      draw(1, 'M250 ' + (103 + 11 * j) + 'l42 -18', { strokeWidth: 1.65 })
    body(2, 'M333 122 389 95 447 120V184L389 213 333 187Z')
    lit(2, 'M333 122 389 148 447 120V184L389 213 333 187Z')
    draw(
      2,
      'M333 122 389 148 447 120M389 148V213M342 125 399 99M376 142 432 114'
    )
    for (let j = 1; j < 7; j++) {
      draw(
        2,
        'M' +
          (333 + 8 * j) +
          ' ' +
          (128 + 3.7 * j) +
          'v52M' +
          (389 + 8 * j) +
          ' ' +
          (154 - 3.95 * j) +
          'v51',
        { strokeWidth: 1.4 }
      )
    }
    for (const [j, x, y] of [
      [0, 87, 229],
      [1, 240, 191],
      [2, 394, 227]
    ]) {
      ring(x, y, 5, 5, dark, active(j))
      if (marker === j) ring(x, y, 9, 9, 'none', red)
    }
    // Shared ext4 workspace.
    for (const y of [280, 258, 236]) {
      path('M' + x0 + ' ' + y + 'a88 32 0 0 0 177 0v20a88 32 0 0 1 -177 0Z', {
        fill: dark
      })
      ring(240.5, y, 88.5, 32, dark)
      path('M' + x0 + ' ' + (y + 4) + 'a88 32 0 0 0 177 0', {
        strokeWidth: 0.85
      })
      for (let t = 0; t < 5; t++)
        path('M' + (177 + t * 5) + ' ' + (y + 31 + t * 1.07) + 'v6', {
          stroke: marker === 0 ? red : pen
        })
      ring(x1 - 26, y + 33, 2.6, 2.6, red, red)
    }
    ring(240, 236, 65, 23, hatch)
    path('M203 234 222 226 241 229 249 225 279 237 241 251Z', {
      fill: dark,
      stroke: red,
      strokeWidth: 2
    })
    path('M203 234 241 247 279 234M201 243V236M281 243V236', { stroke: red })
    for (const [x, y] of [
      [x0, 334],
      [x1, 334],
      [240, 334]
    ])
      path('M' + x + ' ' + y + 'v20', { strokeWidth: 1 })
    path('M152 344H329M148 348L156 340M325 348L333 340')
  }
  return engrave(surface)
}

export const Plate = memo(function Plate({
  id,
  lang,
  marker = 0,
  accent = '#ff825e',
  label,
  className = 'monitor'
}: {
  lang: Locale
  id: string
  marker?: number
  accent?: string
  label: string
  className?: string
}) {
  const hatchId = 'hatch-' + useId().replace(/:/g, '')
  const index = ['11', '14', 'pix'].indexOf(id)
  const graphic = (
    <>
      <defs>
        <pattern
          id={hatchId}
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(28)"
        >
          <path d="M0 0V6" stroke="currentColor" strokeWidth="2" />
        </pattern>
      </defs>
      <g stroke="currentColor" fill="none">
        <path
          d="M25 193H455M240 24V362"
          opacity=".46"
          strokeDasharray="10 4 1 4"
        />
        <path d="M22 42H44M33 31V53M436 42H458M447 31V53M22 345H44M33 334V356M436 345H458M447 334V356" />
      </g>
      <g
        className="engraving"
        stroke="currentColor"
        fill="none"
        strokeWidth="1.6"
        strokeLinejoin="round"
      >
        {index < 0 ? (
          <Systems id={id} marker={marker} accent={accent} lang={lang} />
        ) : (
          plan(index, marker, accent, hatchId)
        )}
      </g>
    </>
  )
  if (className === 'print-inset') return <g>{graphic}</g>
  return (
    <svg
      className={className}
      viewBox="0 0 480 386"
      role="img"
      aria-label={label}
    >
      {graphic}
    </svg>
  )
})
