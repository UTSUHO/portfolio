import type { PlateName } from '@/lib/data/types/notes'

// Small prints for the notebook index and the corresponding article masthead.
// Keep the main subject within the centre of the plate when the paper is cropped.
const ink = '#14253a',
  line = '#93d9d3',
  paper = '#fff0cc',
  red = '#f45b33'
const steps = (n: number) => Array.from({ length: n }, (_, i) => i)

function Pass() {
  return (
    <>
      <circle cx="167" cy="49" r="31" fill={red} />
      <path
        d="M17 85 71 33 105 66 136 27 205 88"
        fill={ink}
        stroke={line}
        strokeWidth="1.7"
      />
      <path
        d="m51 53 20-20 17 17-10-2-6 7-5-7ZM117 51l19-24 23 20-14-1-6 6-8-9Z"
        fill={paper}
      />
      <g fill="#194054" stroke={line} strokeLinejoin="round">
        {steps(4).map(r =>
          steps(5).map(c => {
            const route = c === [0, 1, 1, 2][3 - r]
            return (
              <path
                key={r + '-' + c}
                transform={
                  'translate(' +
                  (48 + 34 * c + (r % 2) * 17) +
                  ' ' +
                  (76 + 15 * r) +
                  ')'
                }
                d="M-17-5 0-10 17-5 17 5 0 10-17 5Z"
                fill={route ? red : ink}
              />
            )
          })
        )}
      </g>
      <path
        d="M116 79V44h27l-7 7 7 7h-27"
        fill={red}
        stroke={paper}
        strokeWidth="2"
      />
      {[
        [42, 76],
        [72, 90],
        [168, 88],
        [193, 104],
        [130, 113]
      ].map(([x, y]) => (
        <path
          key={x}
          transform={'translate(' + x + ' ' + y + ')'}
          d="M0-27 9-10H5L13 2H-13L-5-10H-9Z"
          stroke={line}
          fill="#214d50"
          strokeWidth="1.4"
        />
      ))}
    </>
  )
}
function InterfacePrint() {
  return (
    <>
      {[2, 1, 0].map(i => (
        <g
          key={i}
          transform={'translate(' + (44 + 14 * i) + ' ' + (25 + 10 * i) + ')'}
        >
          <path
            d="M0 0H131V80H0Z"
            fill={i === 1 ? red : ink}
            stroke={line}
            strokeWidth="1.5"
          />
          <path d="M0 15H131" stroke={line} />
        </g>
      ))}
      <path d="M51 32h5m4 0h5m4 0h5" stroke={red} strokeWidth="5" />
      <path d="M52 47H90V98H52Z" fill={paper} />
      <circle cx="71" cy="65" r="13" fill={red} />
      <path d="M52 96 76 66 84 77 90 71V98H52" fill={ink} />
      <path
        d="M99 49H163 M99 56H163 M99 63H126 M99 71H142"
        stroke={line}
        strokeWidth="3"
      />
      <path d="M99 82H137V96H99Z" fill={red} />
      <path
        d="M152 76 180 99 165 100 173 114 163 119 155 103 143 113Z"
        stroke={ink}
        strokeWidth="2"
        fill={paper}
      />
    </>
  )
}
function Network() {
  return (
    <>
      <path
        d="M120 35 42 102H198Z"
        stroke={paper}
        strokeWidth="1.5"
        fill="none"
        strokeDasharray="6 4"
      />
      <path
        d="M120 32V80L42 102M120 80 198 102"
        stroke={line}
        strokeWidth="2.5"
        fill="none"
      />
      <circle
        cx="120"
        cy="80"
        r="13"
        fill={red}
        stroke={paper}
        strokeWidth="1.5"
      />
      <path d="m114 80 4 4 8-9" stroke={paper} strokeWidth="2.5" fill="none" />
      {[
        [120, 34],
        [49, 99],
        [191, 99]
      ].map(([x, y]) => (
        <g
          key={x}
          transform={'translate(' + x + ' ' + y + ')'}
          stroke={line}
          strokeWidth="1.3"
          fill={ink}
        >
          {[12, 0, -12].map(d => (
            <g key={d} transform={'translate(0 ' + d + ')'}>
              <path d="M-26-5 0-12 26-5V5L0 12-26 5Z" />
              <path d="M-26-5 0 2 26-5M0 2V12" />
              <path d="M6 6 12 4" stroke={red} strokeWidth="3" />
            </g>
          ))}
        </g>
      ))}
    </>
  )
}
function Landscape() {
  return (
    <>
      <circle cx="147" cy="53" r="36" fill={red} />
      {steps(6).map(i => (
        <path
          key={i}
          d={'M110 ' + (51 + 6 * i) + 'h74'}
          stroke={ink}
          strokeWidth={1 + i * 0.6}
        />
      ))}
      <path
        d="M0 68 48 33 89 72 113 60 159 89 193 55 240 83V150H0"
        fill={ink}
      />
      <g fill="none" stroke={line}>
        {steps(9).map(i => (
          <path
            key={i}
            d={
              'M0 ' +
              (68 + 10 * i) +
              ' 48 ' +
              (33 + 16 * i) +
              ' 89 ' +
              (72 + 8 * i) +
              ' 113 ' +
              (60 + 12 * i) +
              ' 159 ' +
              (89 + 6 * i) +
              ' 193 ' +
              (55 + 12 * i) +
              ' 240 ' +
              (83 + 8 * i)
            }
          />
        ))}
        {steps(6).map(i => (
          <path
            key={i}
            d={
              'M' +
              8 * i +
              ' ' +
              (68 - (35 * i) / 6) +
              'v99M' +
              (48 + (41 * i) / 6) +
              ' ' +
              (33 + (39 * i) / 6) +
              'v120M' +
              (89 + 4 * i) +
              ' ' +
              (72 - 2 * i) +
              'v98M' +
              (113 + (46 * i) / 6) +
              ' ' +
              (60 + (29 * i) / 6) +
              'v94M' +
              (159 + (34 * i) / 6) +
              ' ' +
              (89 - (34 * i) / 6) +
              'v105M' +
              (193 + (47 * i) / 6) +
              ' ' +
              (55 + (28 * i) / 6) +
              'v110'
            }
          />
        ))}
      </g>
    </>
  )
}

function Construction() {
  return (
    <>
      <circle cx="90" cy="58" r="42" fill={red} />
      <path
        d="M39 18V126M130 9V139M200 30V130M76 6V141M163 12V140"
        stroke={paper}
        strokeDasharray="4 4"
      />
      {[2, 1, 0].map(i => (
        <g
          key={i}
          transform={'translate(120 ' + (39 + 31 * i) + ')'}
          stroke={line}
          strokeWidth="1.6"
          fill={ink}
        >
          <path d="M-80 3-16-24 80 0V8L16 35-80 11Z" />
          <path
            d="M-80 3 16 27 80 0M16 27V35M-47-10 49 13M-32 15 32-12"
            fill="none"
          />
          <path
            d="M-24-9 0-19 46-8 22 2Z"
            fill={i === 1 ? red : paper}
            stroke="none"
          />
        </g>
      ))}
    </>
  )
}
function Calendar() {
  return (
    <>
      <g transform="translate(120 75)">
        <circle r="50" fill={ink} stroke={line} strokeWidth="2" />
        <circle r="39" fill={red} />
        {steps(24).map(i => (
          <path
            key={i}
            d="M0-47V-42"
            stroke={paper}
            strokeWidth="2"
            transform={'rotate(' + 15 * i + ')'}
          />
        ))}
        <ellipse
          rx="95"
          ry="23"
          transform="rotate(-22)"
          fill="none"
          stroke={line}
          strokeWidth="1.6"
        />
        <path d="M0-33V0L21 9" stroke={paper} strokeWidth="5" fill="none" />
        <circle r="5" fill={ink} stroke={paper} strokeWidth="2" />
        <circle cx="83" cy="-37" r="7" fill={paper} />
      </g>
    </>
  )
}
function Cards() {
  return (
    <>
      {[-1, 1, 0].map(i => (
        <g
          key={i}
          transform={
            'translate(' +
            (120 + i * 34) +
            ' ' +
            (74 + Math.abs(i) * 7) +
            ') rotate(' +
            i * 20 +
            ')'
          }
        >
          <rect
            x="-33"
            y="-46"
            width="66"
            height="92"
            rx="3"
            stroke={paper}
            fill={i === 0 ? paper : ink}
            strokeWidth="2"
          />
          <circle cy="-13" r="21" fill={red} />
          <path
            d="M-35-39 1-17 15-25 24-19 17-18 8 0-24 19-8-4Z"
            fill={ink}
            stroke={paper}
            strokeWidth="1.5"
          />
          <path
            d="M-20 24H20M-20 29H20M-20 34H6"
            stroke={i === 0 ? ink : line}
            strokeWidth="2"
          />
        </g>
      ))}
    </>
  )
}

const prints: Record<PlateName, () => React.ReactNode> = {
  pass: Pass,
  interface: InterfacePrint,
  network: Network,
  landscape: Landscape,
  construction: Construction,
  calendar: Calendar,
  cards: Cards
}

export function NotePlate({ plate }: { plate: PlateName }) {
  const Print = prints[plate]
  return (
    <svg
      viewBox="0 0 240 150"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <path d="M0 0H240V150H0Z" fill={ink} />
      <path
        d={steps(16)
          .map(i => 'M' + i * 15 + ' 0v150M0 ' + i * 15 + 'h240')
          .join('')}
        stroke="#294155"
        strokeWidth=".85"
      />
      <Print />
      <path
        d="M9 16h14M16 9v14M217 16h14M224 9v14M9 134h14M16 127v14M217 134h14M224 127v14"
        stroke={paper}
        strokeWidth="1.25"
      />
    </svg>
  )
}
