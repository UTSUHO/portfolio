import {
  Block,
  Trace,
  gridLines,
  line,
  p,
  type V,
  type Tone
} from './primitives'

const range = (n: number) => Array.from({ length: n }, (_, i) => i)

function Rack({
  y,
  slots,
  selected
}: {
  y: number
  slots: number
  selected: boolean
}) {
  const tone = selected ? 'gold' : 'ice'
  const frame = 'var(--' + tone + ')'
  const top = slots * 14 + 6
  const rows = range(slots).map(i => i * 14 - 3)
  return (
    <g stroke={frame}>
      <Block
        at={[-80, y, -11]}
        size={[76, 52, top + 11]}
        tone={tone}
        grid={3}
      />
      <path
        d={gridLines([-76, y + 52, -5], [67, 0, 0], [0, 0, top - 1], 4, slots)}
        strokeWidth=".8"
        opacity=".45"
      />
      <path
        d={line([-73, y + 52, top - 7], [-73, y + 52, 1], [-12, y + 52, 1])}
        strokeWidth="2"
      />
      <path
        d={rows
          .map(
            z =>
              line(
                [-4, y + 4, z],
                [-4, y + 48, z],
                [-4, y + 48, z + 11],
                [-4, y + 4, z + 11]
              ) + 'Z'
          )
          .join('')}
        fill="#071831"
        strokeOpacity=".65"
      />
      <path
        d={rows
          .map(z => line([-4, y + 23, z + 6], [-4, y + 44, z + 6]))
          .join('')}
        strokeWidth="3"
      />
      <path
        d={rows
          .map(z => line([-4, y + 8, z + 6], [-4, y + 15, z + 6]))
          .join('')}
        stroke="var(--mint)"
        strokeWidth="3"
        strokeDasharray="3 2"
        className="mesh-pulse"
      />
      <path
        d={line([-4, y, -10], [-4, y, top], [-80, y, top])}
        stroke="#e5fdff"
        strokeWidth="1.6"
      />
    </g>
  )
}

function Cluster({ marker }: { marker: number }) {
  const graph = marker === 0 ? 'gold' : 'mint'
  const controls = marker === 2 ? 'gold' : 'mint'
  const samples = [
    21, 25, 20, 36, 30, 67, 50, 54, 27, 32, 22, 29, 43, 39, 73, 47, 50, 31, 36,
    42, 33
  ]
  const wave = line(...samples.map((h, i): V => [86, 103 - 10 * i, 58 + h]))
  return (
    <g>
      <Block at={[-120, -100, -24]} size={[244, 200, 12]} tone="ice" grid={8} />
      {[-89, -24, 41].map((y, i) => (
        <g key={y}>
          <Rack y={y} slots={[7, 8, 6][i]} selected={marker === 1} />
          <Trace
            d={line(
              [-4, y + 26, -9],
              [16, y + 26, -9],
              [29, y + 13, -9],
              [55, y + 13, -9]
            )}
            tone={marker === 1 ? 'gold' : 'mint'}
          />
        </g>
      ))}
      <Block at={[42, -92, -11]} size={[72, 184, 16]} tone={controls} />
      <g stroke={'var(--' + controls + ')'}>
        {[-64, -22, 20, 62].map((y, i) => (
          <g key={y}>
            <path d={line([54, y, 6], [102, y, 6])} strokeWidth="3" />
            <Block
              at={[51 + [11, 29, 20, 5][i], y - 11, 6]}
              size={[12, 22, 6]}
              tone={controls}
            />
          </g>
        ))}
      </g>
      <path
        d={line([44, -91, 6], [86, -97, 58]) + line([44, 89, 6], [86, 103, 58])}
        stroke={'var(--' + graph + ')'}
        strokeDasharray="4 4"
      />
      <g className="mesh-float" stroke={'var(--' + graph + ')'}>
        <path
          d={
            line([86, 103, 58], [86, -97, 58], [86, -97, 146], [86, 103, 146]) +
            'Z'
          }
          fill="#071b32"
          fillOpacity=".87"
          strokeWidth="1.6"
        />
        <path
          d={gridLines([86, 103, 58], [0, -200, 0], [0, 0, 88], 10, 4)}
          opacity=".25"
        />
        <path
          d={wave + 'L' + p([86, -97, 58]) + 'L' + p([86, 103, 58]) + 'Z'}
          fill={'var(--' + graph + ')'}
          fillOpacity=".22"
          stroke="none"
        />
        <Trace d={wave} tone={graph} />
        <path
          d={line([86, 97, 138], [86, 69, 138])}
          strokeWidth="4"
          strokeDasharray="4 4"
        />
      </g>
    </g>
  )
}

// Each neuron in a smaller layer receives the four corners of a cell below.
function layer(n: number, z: number, u: number, v: number) {
  return range(n * n).map((i): V => {
    const a = (i % n) - (n - 1) / 2
    const b = Math.floor(i / n) - (n - 1) / 2
    return [a * u - b * v, a * v + b * u, z]
  })
}

const layers = [
  layer(4, 44, 57, 0),
  layer(3, 95, 62, 0),
  layer(2, 123, 91, -24),
  layer(1, 148, 0, 0)
]

const connections = layers.slice(1).map((nodes, i) => {
  const stride = 4 - i
  const below = layers[i]
  const diagonal = below.length - stride
  const outline =
    line(
      below[0],
      below[stride - 1],
      below[below.length - 1],
      below[diagonal]
    ) + 'Z'
  const points = below
    .map(v => 'M' + p(v) + 'm-5 0a5 5 0 1 0 10 0a5 5 0 1 0-10 0Z')
    .join('')
  const links = nodes
    .map((to, j) => {
      const start = j + Math.floor(j / (stride - 1))
      return [0, 1, stride, stride + 1]
        .map(k => line(below[start + k], to))
        .join('')
    })
    .join('')
  return { outline, points, links }
})

function Network({ marker }: { marker: number }) {
  const train = marker === 0 ? 'gold' : 'mint'
  const metrics = marker === 1 ? 'gold' : 'ice'
  const inference = marker === 2 ? 'gold' : 'mint'
  const colors: Tone[] = ['ice', train, 'violet']
  const performance = [
    6, 9, 7, 15, 10, 20, 17, 18, 9, 6, 8, 19, 13, 15, 8, 11, 9, 14
  ]
  return (
    <g>
      <Block
        at={[-110, -110, -32]}
        size={[220, 220, 32]}
        tone="ice"
        grid={10}
      />
      <path
        d={
          line(
            [-104, 110, -3],
            [104, 110, -3],
            [104, 110, -29],
            [-104, 110, -29]
          ) + 'Z'
        }
        fill="#06172e"
        stroke={'var(--' + metrics + ')'}
      />
      <Trace
        tone={metrics}
        d={line(...performance.map((h, i): V => [-102 + i * 12, 110, h - 27]))}
      />
      <path
        d={range(23)
          .map(i => {
            const y = 99 - i * 9
            return line([89, y, 2], [110, y, 2], [110, y, -24])
          })
          .join('')}
        stroke="var(--ice)"
        strokeWidth="3.5"
      />
      <Block at={[-91, -91, 1]} size={[182, 182, 12]} tone="violet" />
      <Block at={[-83, -83, 14]} size={[166, 166, 9]} tone="ice" grid={6} />
      <path
        d={layers[0].map(([x, y, z]) => line([x, y, 23], [x, y, z])).join('')}
        stroke="var(--ice)"
        strokeDasharray="3 3"
      />
      <g className="mesh-float">
        {connections.map(({ outline, points, links }, i) => {
          const pigment = 'var(--' + colors[i] + ')'
          return (
            <g key={i} stroke={pigment}>
              <path
                d={outline}
                fill={pigment}
                fillOpacity={i === 1 ? 0.25 : 0.15}
              />
              <path d={links} strokeWidth="1.2" strokeOpacity=".74" />
              <path
                d={points}
                fill={pigment}
                strokeWidth="8"
                strokeOpacity=".2"
              />
              <path d={points} fill="#ecffff" strokeWidth="2.8" />
            </g>
          )
        })}
        <Trace
          d={line(...layers.map((nodes, i) => nodes[3 - i]))}
          tone={train}
        />
        <Trace
          d={line(...layers.map((nodes, i) => nodes[nodes.length - (4 - i)]))}
          tone={train}
        />
        <Block
          at={[-16, -16, 148]}
          size={[32, 32, 21]}
          tone={inference}
          grid={2}
        />
        <path
          className="mesh-pulse"
          d={line([-16, 16, 169], [16, 16, 169], [16, -16, 169])}
          stroke={'var(--' + inference + ')'}
          strokeWidth="5"
        />
      </g>
    </g>
  )
}

export function Compute({ id, marker }: { id: string; marker: number }) {
  return id === '13' ? <Cluster marker={marker} /> : <Network marker={marker} />
}
