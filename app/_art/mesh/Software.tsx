import { Block, Trace, line, p, type V } from './primitives'

type Focus = { marker: number }
type Point = [number, number]

// Sample one height field for both the wire surface and the report endpoints.
const divisions = 14
const samples = Array.from({ length: divisions + 1 }, (_, i) => i)
const field = samples.map(j =>
  samples.map((i): V => {
    const peak = (u: number, v: number, width: number, height: number) =>
      height / (1 + ((i - u) ** 2 + (j - v) ** 2) / width) ** 2
    const z =
      peak(5, 8, 16, 90) +
      peak(10, 4, 9, 57) +
      peak(11, 11, 6, 46) +
      peak(1, 12, 5, 24)
    return [(i - 7) * 15.5, (j - 7) * 15.5, Math.round(z) - 23]
  })
)

// Draw far to near so each new strip hides the back of the preceding ridge.
const terrain = field.slice(1).map((row, j) => {
  const back = field[j]
  return {
    surface: line(...back, ...row.slice().reverse()) + 'Z',
    lattice: line(...row.flatMap((v, i) => [back[i], v])),
    crest: line(...row)
  }
})

function Reports({ marker }: Focus) {
  const antenna = marker === 0 ? 'var(--gold)' : 'var(--mint)'
  const wire = marker === 1 ? 'var(--gold)' : 'var(--ice)'
  const curve = marker === 2 ? 'var(--gold)' : 'var(--mint)'
  const source = p(field[8][5])
  return (
    <g>
      <Block
        at={[-108.5, -108.5, -43]}
        size={[217, 217, 12]}
        tone="ice"
        grid={6}
      />
      <g stroke={wire} strokeWidth=".8">
        {terrain.map(({ surface, lattice, crest }, i) => (
          <g key={i}>
            <path
              d={surface}
              fill={i % 2 ? '#154162' : '#173756'}
              stroke="none"
            />
            <path d={lattice} strokeOpacity=".58" />
            <path d={crest} strokeWidth="1.3" />
          </g>
        ))}
      </g>
      {[
        [0, 12, 108, 79],
        [10, 4, 278, 61],
        [14, 2, 309, 97]
      ].map(([x, y, cx, cy]) => {
        const pin = p(field[y][x])
        return (
          <g key={x}>
            <Trace
              d={`M${pin} Q${cx} ${cy} ${source}`}
              tone={marker === 0 ? 'gold' : 'mint'}
            />
            <g transform={`translate(${pin})`} stroke={antenna}>
              <ellipse rx="13" ry="6" fill="#112941" />
              <path d="M0 0V-23" strokeWidth="2" />
              <circle cy="-23" r="3.5" fill={antenna} />
            </g>
          </g>
        )
      })}
      <g transform={`translate(${source})`} stroke={antenna}>
        <ellipse rx="28" ry="13" fill="#0f2239" strokeWidth="1.7" />
        <ellipse rx="21" ry="9" fill={antenna} fillOpacity=".3" />
        <path
          d="M-13 0 0-66 13 0 0 6Z M-9-20 5-36H-5L9-20H-9L11 0H-11L9-20"
          fill="#122740"
          strokeWidth="1.8"
        />
        <circle cy="-67" r="6" fill={antenna} />
        <g className="mesh-pulse" strokeWidth="2.4" strokeLinecap="round">
          {[15, 25, 35].map(r => (
            <path
              key={r}
              d={`M${-r} ${-67 - r * 0.67} q${-r} ${r * 0.67} 0 ${
                r * 1.34
              } M${r} ${-67 - r * 0.67} q${r} ${r * 0.67} 0 ${r * 1.34}`}
            />
          ))}
        </g>
      </g>
      <g stroke={curve}>
        <path d="M104 253 172 314M277 177 375 255" strokeWidth="1.8" />
        <path
          d="M104 253 C172 314 277 177 375 255"
          stroke="#0a243c"
          strokeWidth="6"
        />
        <Trace
          d="M104 253 C172 314 277 177 375 255"
          tone={marker === 2 ? 'gold' : 'mint'}
          reverse
        />
        <path d="M99 248h10v10H99Z M370 250h10v10H370Z" fill={curve} />
        <circle cx="172" cy="314" r="4.5" strokeWidth="2" fill="#0c243c" />
        <circle cx="277" cy="177" r="4.5" strokeWidth="2" fill="#0c243c" />
      </g>
    </g>
  )
}

function Desktop({ marker }: Focus) {
  const client = marker === 0 ? 'var(--gold)' : 'var(--mint)'
  const build = marker === 1 ? 'gold' : 'mint'
  const target = marker === 2 ? 'gold' : 'ice'
  return (
    <g>
      <Block at={[-49, -22, -86]} size={[97, 62, 7]} tone="ice" grid={5} />
      <Block at={[-12, -21, -79]} size={[24, 42, 64]} tone="ice" />
      <g
        transform="matrix(1 -.36 0 1 102 135)"
        stroke="var(--ice)"
        strokeWidth="1.6"
      >
        <path d="M0 0 14-5H266L252 0Z" fill="#4582a1" />
        <path d="M252 0 266-5V158L252 163Z" fill="#193f61" />
        <path d="M0 0H252V163H0Z" fill="#112a47" />
        <path d="M8 8H244V144H8Z" fill="#0b1e35" strokeWidth=".8" />
        <path d="M103 153H149" strokeWidth="2.5" />
        <g opacity=".6" strokeWidth=".9">
          {Array.from({ length: 12 }, (_, i) => (
            <path
              key={i}
              d={`M8 ${40 + i * 9}C87 ${10 + i * 3} 125 ${147 - i * 5} 244 ${
                21 + i * 11
              }`}
            />
          ))}
          <path
            d="M142 83L142 107 M159 84L159 113 M177 81L177 119 M194 73L194 124 M211 60L211 130 M228 42L228 136"
            strokeWidth=".65"
          />
        </g>
        <path d="M210 16h25M218 22h17M18 18h6m4 0h6m4 0h6" strokeWidth="2" />
      </g>
      <g className="mesh-float">
        <g
          transform="matrix(1 -.36 0 1 52 176)"
          stroke={client}
          strokeWidth="2"
        >
          <path d="M0 0H161V110H0Z" fill="#122f49" />
          <path d="M0 0H161V20H0Z" fill={client} fillOpacity=".28" />
          <path d="M9 10h4m5 0h4m5 0h4m111 0h10" strokeWidth="3.5" />
          <path
            d="M11 31H60V99H11Z M72 34H149M72 49H125M72 63H138M72 92H95"
            strokeWidth="1.5"
          />
          <path
            d="M35 42 52 51V73L35 82 18 73V51Z M18 51 35 60 52 51 M35 60V82"
            fill={client}
            fillOpacity=".16"
          />
          <path d="M110 81H149V98H110Z" fill={client} fillOpacity=".65" />
        </g>
      </g>
      <g stroke={`var(--${build})`}>
        <Trace d="M214 174 261 157 289 170 317 157 394 193V217" tone={build} />
        <Trace d="M214 187 261 170 289 183 317 170 380 200V217" tone={build} />
        <path
          d="M253 163 289 146 325 163V182L289 199 253 182Z"
          fill="#123651"
          strokeWidth="2"
        />
        <path
          d="M253 163 289 180 325 163M289 180V199 M265 158 301 175 M277 152 313 169 M265 169 301 152 M277 175 313 158"
          fill="none"
        />
        <path d="M262 173v7m6-4v7m6-4v7m6-4v7" strokeWidth="3" />
      </g>
      {[0, 1, 2].map(i => (
        <Block
          key={i}
          at={[106, -58, i * 25 - 19]}
          size={[44, 44, 14]}
          tone={target}
          grid={i === 2 ? 4 : 0}
        />
      ))}
    </g>
  )
}

// Extrude the contours of the code brackets rather than scaling font glyphs.
const brackets: Point[][] = [
  [
    [0, 52],
    [43, 9],
    [56, 22],
    [26, 52],
    [56, 82],
    [43, 95]
  ],
  [
    [60, 107],
    [95, 0],
    [115, 0],
    [80, 107]
  ],
  [
    [119, 22],
    [132, 9],
    [175, 52],
    [132, 95],
    [119, 82],
    [149, 52]
  ]
]

function Developer({ marker }: Focus) {
  const route = marker === 0 ? 'gold' : 'mint'
  const code = marker === 1 ? 'var(--gold)' : 'var(--ice)'
  const sheet = marker === 2 ? 'var(--gold)' : 'var(--mint)'
  return (
    <g>
      <Block at={[-105, -105, -47]} size={[210, 210, 18]} tone="ice" grid={9} />
      <g stroke={`var(--${route})`}>
        {[-1, 1].map(sign => (
          <g key={sign} transform={`translate(240 0) scale(${sign} 1)`}>
            <path d="M0 313 103 264 M0 289 103 240" strokeDasharray="4 5" />
            <path
              d="M0 301 103 252V155 M50 277V226L101 201V150"
              stroke="#0d213c"
              strokeWidth="5"
            />
            <Trace d="M0 301 103 252V155" tone={route} />
            <Trace d="M0 301 50 277V226L101 201V150" tone={route} />
            <path
              d="M103 241 125 252 103 263 81 252Z M50 268 68 277 50 286 32 277Z"
              strokeWidth="1.8"
              fill="#112943"
            />
            <path
              d="M103 246 115 252 103 258 91 252Z M50 273 59 277 50 281 41 277Z"
              fill={`var(--${route})`}
            />
          </g>
        ))}
      </g>
      <Block at={[43, 43, -28]} size={[45, 45, 15]} tone={route} grid={3} />
      <path
        d="M225 286 240 279 255 286 240 293Z"
        stroke={`var(--${route})`}
        fill={`var(--${route})`}
        className="mesh-pulse"
      />
      <g transform="matrix(1 .36 0 1 52 56)" stroke={code}>
        {brackets.map((points, index) => (
          <g key={index}>
            {points.map(([x, y], i) => {
              const [u, v] = points[(i + 1) % points.length]
              return (
                <path
                  key={i}
                  d={`M${x} ${y} l14-11 L${u + 14} ${v - 11} ${u} ${v} Z`}
                  fill="#145476"
                />
              )
            })}
            <polygon
              points={points.join(' ')}
              fill="#19435f"
              strokeWidth="2.3"
            />
            <polygon points={points.join(' ')} fill={code} fillOpacity=".27" />
          </g>
        ))}
        <path
          d="M0 52 26 52 21 31 34 44 43 9M26 52 21 73 34 60 43 95 M69 80 89 80 76 58 96 58 85 32 105 32 M175 52 149 52 154 31 141 44 132 9 M149 52 154 73 141 60 132 95"
          strokeOpacity=".62"
          strokeWidth=".9"
        />
      </g>
      <g className="mesh-float">
        <g
          transform="matrix(1 -.36 0 1 270 83)"
          stroke={sheet}
          strokeWidth="1.8"
        >
          {[30, 15, 0].map(x => (
            <path
              key={x}
              transform={`translate(${x} ${x * 0.88})`}
              d="M0 0H94L125 31V142H0Z"
              fill="#0e3045"
            />
          ))}
          <path d="M94 0V31H125Z" fill={sheet} fillOpacity=".44" />
          <path d="M14 21H69 M14 35H53" strokeWidth="4" />
          <path d="M14 55H112V127H14Z M14 79H112 M14 103H112 M42 55V127" />
          <path d="M23 67H33 M23 91H33 M23 115H33" strokeWidth="5" />
          <path d="M52 67H93 M52 91H103 M52 115H81" strokeWidth="2.5" />
        </g>
      </g>
    </g>
  )
}

export function Software({ id, marker }: Focus & { id: string }) {
  if (id === '09') return <Reports marker={marker} />
  if (id === '08') return <Desktop marker={marker} />
  return <Developer marker={marker} />
}
