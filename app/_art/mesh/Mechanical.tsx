import { gridLines, line, p, Trace, type V } from './primitives'

const range = (n: number) => Array.from({ length: n }, (_, i) => i)
const xy = (x: number, y: number) =>
  Math.round(x * 10) / 10 + ' ' + Math.round(y * 10) / 10

// The two bolt circles are viewed through the same foreshortening as the cylindrical faces.
const tilt = 0.405
function Crown({
  r,
  y,
  selected
}: {
  r: number
  y: number
  selected?: boolean
}) {
  const holes = r * 0.79,
    hub = r * 0.61
  const lattice = range(32)
    .map(i => {
      const point = (n: number, radius: number) => {
        const a = (n * Math.PI) / 16
        return xy(radius * Math.cos(a), radius * Math.sin(a))
      }
      return (
        'M' +
        point(i, r) +
        'L' +
        point(i - 0.5, holes) +
        'L' +
        point(i, hub) +
        'L' +
        point(i + 1, r)
      )
    })
    .join('')
  return (
    <g
      transform={'translate(240 ' + y + ') scale(1 ' + tilt + ')'}
      stroke="var(--ice)"
      strokeWidth="2"
    >
      <circle r={r} fill="var(--ice-face)" />
      <g className="mesh-turn">
        <path d={lattice} opacity=".6" strokeWidth="1.25" />
        <circle r={holes} strokeWidth="1.2" opacity=".65" />
        {range(8).map(i => (
          <g
            key={i}
            transform={
              'rotate(' + (i * 45 + 12) + ') translate(' + holes + ' 0)'
            }
          >
            <circle r="14" fill="#0c263b" strokeWidth="1.8" />
            <circle r="10" fill="#081527" strokeWidth="1.2" />
          </g>
        ))}
      </g>
      <circle r={r - 6} strokeWidth="2.6" />
      <circle
        r={hub}
        fill={selected ? 'var(--gold-face)' : '#0c3452'}
        stroke={selected ? 'var(--gold)' : 'var(--mint)'}
        strokeWidth="3"
      />
      <path
        d={range(32)
          .map(i => {
            const a = (i * Math.PI) / 16,
              cos = Math.cos(a),
              sin = Math.sin(a)
            return 'M' + xy(cos * 55, sin * 55) + 'L' + xy(cos * hub, sin * hub)
          })
          .join('')}
        stroke={selected ? 'var(--gold)' : 'var(--ice)'}
        opacity=".64"
        strokeWidth="1.4"
      />
      <circle
        r="60"
        stroke={selected ? 'var(--gold)' : 'var(--ice)'}
        strokeWidth="2.5"
      />
      <circle r="54" fill="var(--steel)" strokeWidth="3" />
      <path
        d="M-54 0Q0 -50 54 0A54 54 0 0 1 -54 0Z"
        fill="#081b33"
        strokeWidth="1.6"
      />
      <circle r="54" strokeWidth="2.6" />
    </g>
  )
}

function Wall({
  r,
  y,
  h,
  selection
}: {
  r: number
  y: number
  h: number
  selection?: number
}) {
  const slices = 20
  const pos = (n: number, drop: number) => {
    const a = (n * Math.PI) / slices
    return xy(240 - r * Math.cos(a), y + tilt * r * Math.sin(a) + drop)
  }
  const arc = 'A' + r + ' ' + r * tilt + ' 0 0 '
  const strip = (a: number, b: number, top = 0, bottom = h) =>
    'M' +
    pos(a, top) +
    arc +
    '0 ' +
    pos(b, top) +
    'L' +
    pos(b, bottom) +
    arc +
    '1 ' +
    pos(a, bottom) +
    'Z'
  const rows = h > 50 ? 4 : 2
  const wires = range(slices)
    .map(i => {
      let d = 'M' + pos(i, 0) + 'L' + pos(i, h)
      for (const j of range(rows)) {
        const odd = j % 2
        d +=
          'M' +
          pos(i + odd, (j * h) / rows) +
          'L' +
          pos(i + 1 - odd, ((j + 1) * h) / rows)
      }
      return d
    })
    .join('')
  return (
    <g stroke="var(--ice)" strokeWidth="1.5">
      <path d={strip(0, slices)} fill="var(--steel)" />
      <path d={wires} opacity=".65" strokeWidth=".85" />
      <path
        d={range(rows - 1)
          .map(
            i =>
              'M' +
              pos(0, (h * (i + 1)) / rows) +
              arc +
              '0 ' +
              pos(slices, (h * (i + 1)) / rows)
          )
          .join('')}
        opacity=".64"
        strokeWidth=".9"
      />
      <path d={strip(0, slices, h - 6)} fill="#11263c" stroke="var(--mint)" />
      {selection !== undefined && (
        <path
          d={strip(selection, selection + 4)}
          fill="var(--gold)"
          fillOpacity=".5"
          stroke="var(--gold)"
          strokeWidth="2.1"
        />
      )}
    </g>
  )
}

function Flange({ marker }: { marker: number }) {
  const [x, y, u, v] = [
    [305, 118, 386, 52],
    [175, 224, 82, 183],
    [342, 327, 398, 302]
  ][marker]
  return (
    <g>
      <Wall y={250} r={177} h={35} selection={marker === 2 ? 12 : undefined} />
      <Crown y={250} r={177} />
      <Wall y={135} r={98} h={115} selection={marker === 1 ? 3 : undefined} />
      <Wall y={105} r={144} h={36} />
      <Crown y={105} r={144} selected={marker === 0} />
      <path
        d="M240 19V121 M59 250H30 M421 250H450"
        stroke="var(--mint)"
        strokeDasharray="12 5 2 5"
        opacity=".66"
      />
      <g stroke="var(--gold)">
        <path
          d={'M' + xy(x, y) + 'L' + xy(u, v) + 'h' + (u > 240 ? 51 : -51)}
          strokeWidth="1.9"
        />
        <circle cx={x} cy={y} r="9" className="mesh-pulse" strokeWidth="2" />
        <circle cx={x} cy={y} r="4" fill="#fff3c7" />
      </g>
    </g>
  )
}

// A bored support with a machined foot. The front and back profiles share
// the same local coordinates. The diagonal ribs terminate on the base.
function Support({ marker }: { marker: number }) {
  const body = marker === 0 ? 'var(--gold)' : 'var(--ice)'
  const edge = marker === 1 ? 'var(--gold)' : 'var(--mint)'
  const bore = marker === 2 ? 'var(--gold)' : 'var(--ice)'
  const back: V = [-126, -84, -13],
    front: V = [-126, 84, -13],
    tip: V = [126, 84, -13],
    right: V = [126, -84, -13]
  const profile = 'M-82 118V0A82 82 0 0 1 82 0V118Z'
  const rim = 'M-46 0A46 46 0 1 0 46 0A46 46 0 1 0 -46 0Z'
  const ribs = range(17)
    .map(i => {
      const theta = (i * Math.PI) / 16
      const a = 82 * Math.cos(theta),
        b = 105 + 82 * Math.sin(theta)
      return line([a, -44, b], [a, 4, b])
    })
    .join('')
  return (
    <g transform="translate(14.4 21) scale(.94)" strokeWidth="1.55">
      <g stroke="var(--ice)">
        <path
          d={line(front, tip, [126, 84, -51], [-126, 84, -51]) + 'Z'}
          fill="var(--ice-face)"
        />
        <path
          d={line(tip, right, [126, -84, -51], [126, 84, -51]) + 'Z'}
          fill="#122839"
        />
        <path
          d={line(back, front, tip, right) + 'Z'}
          fill="#174463"
          stroke={body}
        />
        <path
          d={
            gridLines(back, [252, 0, 0], [0, 168, 0], 9, 6) +
            gridLines(front, [252, 0, 0], [0, 0, -38], 9, 1)
          }
          opacity=".58"
          strokeWidth=".9"
        />
        <path d={line([-126, 84, -43], [126, 84, -43], [126, -84, -43])} />
        {[-100, 100].map(x => (
          <g key={x} transform={'translate(' + p([x, 55, -13]) + ')'}>
            <ellipse rx="17" ry="8" fill="#081625" stroke={bore} />
            <ellipse rx="21" ry="10" stroke={bore} opacity=".72" />
          </g>
        ))}
        <path
          transform="matrix(.88 .42 0 1 278.72 94.52)"
          d={profile}
          fill="var(--ice-face)"
        />
        <path
          d={
            line([82, -44, 105], [82, 4, 105], [82, 4, -13], [82, -44, -13]) +
            'Z'
          }
          fill="#103051"
        />
        <path
          d={ribs + gridLines([82, -44, 105], [0, 48, 0], [0, 0, -118], 2, 5)}
          strokeWidth="1"
          strokeOpacity=".79"
        />
        <g transform="matrix(.88 .42 0 1 236.48 114.68)">
          <path
            d={profile}
            fill="var(--steel)"
            stroke={body}
            strokeWidth="2.6"
          />
          {marker === 0 && (
            <path
              d={profile + rim}
              fillRule="evenodd"
              fill="var(--gold)"
              fillOpacity=".18"
              stroke="none"
            />
          )}
          <path
            d={range(24)
              .map(i => {
                const a = (i * Math.PI) / 12
                const x = Math.cos(a),
                  y = Math.sin(a)
                const end = y <= 0 ? 82 : Math.min(118 / y, 82 / Math.abs(x))
                return 'M' + xy(56 * x, 56 * y) + 'L' + xy(end * x, end * y)
              })
              .join('')}
            strokeWidth=".95"
            opacity=".73"
          />
          <path
            d={rim}
            fill="var(--ice-face)"
            stroke={bore}
            strokeWidth="2.6"
          />
          <path
            d="M-5 -45.7A46 46 0 0 0 45.7 5A46 46 0 0 0 -5 -45.7Z"
            fill="#0b172a"
            stroke={bore}
            strokeWidth="1.25"
          />
          <circle r="57" stroke={bore} strokeWidth="2.2" />
          <path
            d={rim}
            className="mesh-stream"
            pathLength="100"
            strokeDasharray="6 44"
            strokeDashoffset="-16"
            strokeWidth="3"
            stroke="#edffff"
          />
          <circle r="51.5" stroke={bore} strokeWidth="1.2" />
          <Trace
            d="M-82 118V0A82 82 0 0 1 82 0V118"
            tone={marker === 1 ? 'gold' : 'mint'}
          />
          {marker === 2 && (
            <circle
              r="52"
              className="mesh-pulse"
              stroke={bore}
              strokeWidth="9"
              opacity=".7"
            />
          )}
        </g>
        {[-70, 53].map(x => {
          const a: V = [x, 4, 70],
            b: V = [x, 76, -13],
            c: V = [x + 17, 76, -13],
            d: V = [x + 17, 4, 70]
          return (
            <g key={x} stroke={edge} strokeWidth={marker === 1 ? 2.7 : 1.55}>
              <path d={line(d, c, [x + 17, 4, -13]) + 'Z'} fill="#102941" />
              <path d={line(a, b, c, d) + 'Z'} fill="var(--mint-face)" />
              <path
                d={gridLines(a, [17, 0, 0], [0, 72, -83], 1, 4)}
                opacity=".76"
                strokeWidth=".85"
              />
            </g>
          )
        })}
        <Trace
          d={line(front, tip, right)}
          tone={marker === 0 ? 'gold' : 'ice'}
        />
      </g>
    </g>
  )
}

export function Mechanical({ id, marker }: { id: string; marker: number }) {
  return id === '11' ? <Flange marker={marker} /> : <Support marker={marker} />
}
