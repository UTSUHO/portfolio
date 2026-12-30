import { Block, Trace, line, type V } from './mesh/primitives'

function Agent() {
  return (
    <g className="mesh-float" stroke="var(--mint)">
      <circle cy="44" r="41" fill="var(--mint-face)" strokeWidth="1.8" />
      <path
        d="M-41 44 -18 11 16 14 40 35 32 68 2 85 -32 69Z M-18 11 -15 35 16 14 19 42 40 35 M-41 44 -15 35 -4 61 -32 69 -15 35 19 42 -4 61 2 85 19 42 32 68 -4 61"
        opacity=".8"
      />
      <path
        d="M-15 35 16 14 19 42Z M-32 69 -4 61 2 85Z"
        fill="var(--mint)"
        fillOpacity=".4"
      />
      <Trace d="M-41 44 -15 35 19 42 -4 61 -32 69" />
      {[
        [-15, 35],
        [19, 42],
        [-4, 61],
        [16, 14],
        [-32, 69],
        [40, 35]
      ].map(([x, y]) => (
        <g key={x}>
          <circle
            cx={x}
            cy={y}
            r="7"
            fill="var(--mint)"
            opacity=".35"
            stroke="none"
          />
          <circle cx={x} cy={y} r="3" fill="#efffff" />
        </g>
      ))}
    </g>
  )
}

function Workbench({ marker }: { marker: number }) {
  const screen = marker === 0 ? 'var(--gold)' : 'var(--ice)'
  const session = marker === 1 ? 'gold' : 'mint'
  const container = marker === 2 ? 'gold' : 'ice'
  return (
    <g stroke="var(--ice)" strokeWidth="1.5">
      {/* A browser at the back of the projection and an isolated runtime at the front. */}
      <path
        d="M55 220 285 334 425 266 193 154Z"
        strokeDasharray="3 6"
        opacity=".48"
      />
      <g transform="matrix(1 .42 0 1 50 42)">
        <path d="M0 0 12 -11H240V147L228 158H0Z" fill="var(--ice-face)" />
        <path d="M228 0 240 -11V147L228 158Z" fill="#0a273e" />
        <rect
          width="228"
          height="158"
          fill="#0d1e36"
          stroke={screen}
          strokeWidth="2.5"
        />
        <path d="M0 22H228M49 22V158" stroke={screen} />
        <path d="M0 0H228V22H0Z" fill={screen} fillOpacity=".2" stroke="none" />
        <path
          d="M11 11H33"
          stroke={screen}
          strokeLinecap="round"
          strokeWidth="4"
          strokeDasharray="1 9"
        />
        <path
          d="M11 40H39M11 65H38M11 77H29M11 89H34M11 137H24"
          opacity=".67"
          strokeWidth="2"
        />
        <path d="M0 47H49V57H0Z" fill={screen} stroke="none" opacity=".55" />
        <rect x="61" y="119" width="154" height="25" strokeWidth="1.3" />
        <path
          d="M70 127L76 132 70 137M82 137H94"
          stroke="var(--mint)"
          strokeWidth="2.5"
        />
        <path
          d="M101 132H148"
          className="mesh-typing"
          stroke={screen}
          strokeWidth="3"
        />
        <path
          d="M77 57H152L162 67V84H77Z"
          fill="var(--ice-face)"
          strokeWidth="1.2"
        />
        <path d="M88 68H139M88 75H120" strokeWidth="2" />
        <path
          d="M126 40H211V61H175L168 68V61H126Z"
          fill={screen}
          fillOpacity=".19"
          stroke={screen}
        />
        <path d="M145 51H198" stroke={screen} strokeWidth="2.5" />
        <path d="M65 78 71 81V88L65 91 59 88V81Z" fill="var(--mint)" />
        <path d="M78 96H137M78 103H111" opacity=".75" strokeWidth="2" />
      </g>
      <Trace d="M100 221V245L260 322 337 286" tone={session} />
      <Trace
        d="M114 227V240L261 310 320 281"
        tone={marker === 1 ? 'gold' : 'ice'}
        reverse
      />
      <g transform="translate(111 65)">
        <Block
          at={[-44, -44, 0]}
          size={[88, 88, 14]}
          tone={container}
          grid={5}
        />
      </g>
      <g transform="translate(351 187)">
        <path
          d="M-77 0 0 -37 77 0V85L0 122 -77 85Z"
          fill="#0b2440"
          fillOpacity=".58"
          stroke={'var(--' + container + ')'}
          strokeWidth="2"
        />
        <path
          d="M-77 85 0 48 77 85M0 -37V48"
          opacity=".65"
          strokeDasharray="4 4"
        />
        <path
          d="M-77 0 0 37 77 0 0 -37Z"
          fill="var(--ice-face)"
          fillOpacity=".5"
        />
        <path
          d="M-77 0 0 37 77 0M0 37V122"
          stroke={'var(--' + container + ')'}
          strokeWidth="2"
        />
        <path
          d="M-58 -9 19 28M-38 -18 39 18M-19 -28 58 9M-58 9 19 -28M-38 18 39 -18M-19 28 58 -9"
          opacity=".64"
          strokeWidth="1"
        />
        <Agent />
      </g>
      <path
        d="M274 266 351 303 428 266V280L351 317 274 280Z"
        fill="#102339"
        stroke={'var(--' + container + ')'}
        strokeWidth="2"
      />
      <path
        d="M282 277 292 282M297 284 307 289M312 291 322 296"
        strokeWidth="3.5"
        stroke="var(--mint)"
      />
    </g>
  )
}

const frame = 'M0 -113 95 -57V57L0 113 -95 57V-57Z'
const aperture = 'M0 -83 70 -42V42L0 83 -70 42V-42Z'
const corners = [
  [-95, 57],
  [0, 113],
  [95, 57],
  [95, -57]
]

// Each section lies across the two opposed streams. Draw rear sections first.
function Gateway({ marker }: { marker: number }) {
  const rim = marker === 0 ? 'var(--gold)' : 'var(--ice)'
  const outbound = marker === 1 ? 'gold' : 'mint'
  const reply = marker === 2 ? 'gold' : 'violet'
  const sections = [-85, -45, -5, 35, 75]
  const casing = [0, 1, 2].map(i => {
    const pt = (j: number, y: number): V => [corners[j][0], y, corners[j][1]]
    return (
      <g key={i}>
        <path
          d={line(pt(i, 75), pt(i + 1, 75), pt(i + 1, -85), pt(i, -85)) + 'Z'}
          fill={['var(--ice-face)', '#194c6c', '#0d2c4c'][i]}
          fillOpacity=".88"
        />
        {sections.map((y, j) => (
          <g key={y}>
            <path d={line(pt(i, y), pt(i + 1, y))} strokeWidth="1.25" />
            {j > 0 && (
              <path
                d={line(pt(i, y), pt(i + 1, sections[j - 1]))}
                opacity=".54"
                strokeWidth="1"
              />
            )}
          </g>
        ))}
      </g>
    )
  })
  return (
    <g transform="translate(0 -22)" stroke="var(--ice)" strokeWidth="1.5">
      <path
        d={line([0, 233, 0], [0, -233, 0])}
        strokeDasharray="14 5 2 5"
        opacity=".6"
      />
      {sections.slice(0, -1).map((y, i) => (
        <g
          key={y}
          transform={
            'matrix(.88 .42 0 1 ' +
            (240 - 0.88 * y) +
            ' ' +
            (218 + 0.42 * y) +
            ')'
          }
        >
          <path
            d={frame + aperture}
            fillRule="evenodd"
            fill="#102a47"
            fillOpacity=".4"
            strokeWidth="1.2"
            opacity=".64"
          />
          {i === 2 && (
            <path
              d={aperture}
              className="mesh-pulse"
              stroke="var(--mint)"
              strokeWidth="3"
            />
          )}
        </g>
      ))}
      {casing}
      {[1, -1].map(dir => {
        const z = 25 * dir
        const tone = dir === 1 ? outbound : reply
        return (
          <g key={dir}>
            <Trace
              d={line([0, 226, z], [0, -226, z])}
              tone={tone}
              reverse={dir < 0}
            />
            <path
              d={
                line([0, 210, z + 8], [0, -210, z + 8]) +
                line([0, 210, z - 8], [0, -210, z - 8])
              }
              stroke={'var(--' + tone + ')'}
              opacity=".55"
              strokeWidth="1"
            />
            {[-215, 178].map(depth => (
              <g
                key={depth}
                fill={'var(--' + tone + '-face)'}
                stroke={'var(--' + tone + ')'}
                strokeWidth="1.8"
              >
                <path
                  d={
                    line(
                      [0, depth, z + 11],
                      [0, depth + 37, z + 11],
                      [0, depth + 37, z - 11],
                      [0, depth, z - 11]
                    ) + 'Z'
                  }
                />
                <path
                  d={line(
                    [0, depth + 18 + dir * 6, z + 6],
                    [0, depth + 18 - dir * 4, z],
                    [0, depth + 18 + dir * 6, z - 6]
                  )}
                  strokeWidth="3"
                />
              </g>
            ))}
          </g>
        )
      })}
      <g transform="matrix(.88 .42 0 1 174 249.5)" stroke={rim} strokeWidth="2">
        <path
          d={frame + aperture}
          fillRule="evenodd"
          fill="var(--ice-face)"
          stroke="var(--ice)"
        />
        <path d={aperture} strokeWidth="5" />
        <path d="M0 -113V-83M95 -57 70 -42M95 57 70 42M0 113V83M-95 57 -70 42M-95 -57 -70 -42" />
        <path d="M-82 -36V36M82 -36V36" strokeDasharray="2 5" strokeWidth="9" />
        <path d="M-47 -73 0 -101 47 -73 M-47 73 0 101 47 73" strokeWidth="3" />
      </g>
    </g>
  )
}

export function Systems({ id, marker }: { id: string; marker: number }) {
  return id === '14' ? (
    <Workbench marker={marker} />
  ) : (
    <Gateway marker={marker} />
  )
}
