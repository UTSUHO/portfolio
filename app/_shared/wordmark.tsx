// The boot screen and header use the same five-by-seven bitmap alphabet.
export const stamp = {
  R: [30, 17, 17, 30, 20, 18, 17],
  E: [31, 16, 16, 30, 16, 16, 31],
  I: [31, 4, 4, 4, 4, 4, 31],
  U: [17, 17, 17, 17, 17, 17, 14],
  T: [31, 4, 4, 4, 4, 4, 4],
  S: [15, 16, 16, 14, 1, 1, 30],
  H: [17, 17, 17, 31, 17, 17, 17],
  O: [14, 17, 17, 17, 17, 17, 14]
} as const

function makeTitle() {
  let x = 0,
    path = ''
  for (const letter of 'REI UTSUHO') {
    if (letter === ' ') {
      x += 5
      continue
    }
    const rows = stamp[letter as keyof typeof stamp]
    rows.forEach((bits, y) => {
      // Combine adjacent lit pixels in each row into a single SVG run.
      const row = bits.toString(2).padStart(5, '0')
      for (const run of row.matchAll(/1+/g)) {
        const length = run[0].length
        path +=
          'M' + (x + run.index) + ' ' + y + 'h' + length + 'v1h-' + length + 'Z'
      }
    })
    x += 6
  }
  return path
}
const title = makeTitle()

export function Wordmark() {
  return (
    <svg viewBox="0 0 58 7" aria-hidden="true" shapeRendering="crispEdges">
      <path d={title} />
    </svg>
  )
}
