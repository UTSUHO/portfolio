export type V = [number, number, number]
export type Tone = 'ice' | 'mint' | 'gold' | 'violet'

// A single oblique projection keeps the scales of all three visible planes consistent.
const round = (n: number) => Math.round(n * 10) / 10
export const p = ([x, y, z]: V) =>
  round(240 + 0.88 * (x - y)) + ' ' + round(218 + 0.42 * (x + y) - z)
export const line = (...points: V[]) => 'M' + points.map(p).join('L')

export function gridLines(
  origin: V,
  u: V,
  v: V,
  columns: number,
  rows = columns
) {
  if (!columns || !rows) return ''
  const pt = (i: number, j: number): V =>
    origin.map(
      (n, axis) => n + (u[axis] * i) / columns + (v[axis] * j) / rows
    ) as V
  let d = ''
  for (let i = 1; i < columns; i++) d += line(pt(i, 0), pt(i, rows))
  for (let j = 1; j < rows; j++) d += line(pt(0, j), pt(columns, j))
  for (let k = 1; k < columns + rows; k++) {
    d += line(
      pt(Math.min(k, columns), Math.max(0, k - columns)),
      pt(Math.max(0, k - rows), Math.min(k, rows))
    )
  }
  return d
}

export function Block({
  at: [x, y, z],
  size: [w, d, h],
  tone = 'ice',
  grid = 0
}: {
  at: V
  size: V
  tone?: Tone
  grid?: number
}) {
  const a: V = [x, y, z + h],
    b: V = [x + w, y, z + h],
    c: V = [x + w, y + d, z + h],
    e: V = [x, y + d, z + h]
  const f: V = [x + w, y, z],
    g: V = [x + w, y + d, z],
    j: V = [x, y + d, z]
  return (
    <g stroke={'var(--' + tone + ')'} strokeWidth="1.35">
      <path d={line(b, c, g, f) + 'Z'} fill="#0d213c" />
      <path d={line(e, c, g, j) + 'Z'} fill="#152c45" />
      <path
        d={line(e, c, g, j) + 'Z'}
        fill={'var(--' + tone + ')'}
        fillOpacity=".18"
      />
      <path d={line(a, b, c, e) + 'Z'} fill={'var(--' + tone + '-face)'} />
      {!!grid && (
        <path
          d={gridLines(a, [w, 0, 0], [0, d, 0], grid)}
          strokeOpacity=".55"
          strokeWidth=".8"
        />
      )}
      <path d={line(e, c, b)} strokeWidth="1.7" />
    </g>
  )
}

export function Trace({
  d,
  tone = 'mint',
  reverse = false
}: {
  d: string
  tone?: Tone
  reverse?: boolean
}) {
  const pulse = reverse ? 'mesh-stream mesh-reverse' : 'mesh-stream'
  return (
    <g stroke={'var(--' + tone + ')'} fill="none" strokeLinecap="round">
      <path d={d} strokeWidth="5" opacity=".13" />
      <path d={d} strokeWidth="1.65" opacity=".87" />
      <g strokeDasharray="6 44" strokeDashoffset="-16">
        <path
          className={pulse}
          d={d}
          pathLength="100"
          strokeWidth="6"
          opacity=".5"
        />
        <path
          className={pulse}
          d={d}
          pathLength="100"
          strokeWidth="2.25"
          stroke="#f1ffff"
        />
      </g>
    </g>
  )
}
