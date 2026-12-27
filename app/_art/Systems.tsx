import { Fragment } from 'react'
import type { Locale } from '@/lib/locale'

type Props = { id: string; marker: number; accent: string; lang: Locale }
const paper = 'var(--display)'

// These are explanatory plates, not screenshots or live telemetry.
function Gateway({ marker, accent, lang }: Props) {
  const zh = lang === 'zh'
  const ink = (i: number) => (marker === i ? accent : 'currentColor')
  return (
    <g
      fontFamily="var(--mono)"
      fontSize={16}
      fontWeight="bold"
      textAnchor="middle"
    >
      <path d="M30 52H450V109H30Z" fill={paper} />
      <path d="M190 52V109M68 80H98M102 76L109 80 102 84M173 80H206M201 75 206 80 201 85" />
      <path d="M44 69H74V89H44ZM48 95H69M58 90V95" fill={paper} />
      <g stroke="none" fill="currentColor">
        <text x="139" y="86">
          {zh ? '工作台' : 'Client'}
        </text>
        <text x="320" y="86">
          {zh ? '外层 WebSocket 网关' : 'WebSocket gateway'}
        </text>
      </g>
      <rect
        x="30"
        y="141"
        width="420"
        height="192"
        strokeDasharray="8 5"
        fill={paper}
      />
      <text x="192" y="161" fill="currentColor" stroke="none">
        {zh ? '容器内  /  聚合网关' : 'Container  /  Agent Gateway'}
      </text>
      <g stroke={ink(0)}>
        <path d="M351 109V184H311M319 178 311 184 319 190" strokeWidth="2.7" />
        <rect
          x="160"
          y="171"
          width="150"
          height="40"
          fill={ink(0)}
          fillOpacity=".12"
        />
        <text x="235" y="197" stroke="none" fill={ink(0)}>
          {zh ? '请求转发' : 'Forwarding'}
        </text>
      </g>
      <g stroke={ink(1)}>
        <path
          d="M235 212V228H105V246M235 228H335V246M99 239 105 246 111 239M329 239 335 246 341 239"
          strokeWidth="2.4"
        />
        {[
          [zh ? '直接转发' : 'Relay', 'WebSocket'],
          [zh ? '协议适配' : 'Adapter', 'HTTP + SSE']
        ].map(([name, transport], i) => (
          <g key={name} transform={'translate(' + (51 + 223 * i) + ' 246)'}>
            <rect width="113" height="65" fill={ink(1)} fillOpacity=".12" />
            <path d="M0 32H113" />
            <text x="56" y="22" fill={ink(1)} stroke="none">
              {transport}
            </text>
            <text x="56" y="54" fill="currentColor" stroke="none">
              {name}
            </text>
          </g>
        ))}
      </g>
      <g stroke={ink(2)} strokeWidth="2.5">
        <path
          d="M164 276H274M220 276V321H420V109M414 118 420 109 426 118"
          strokeDasharray="9 4"
        />
        <circle r="7" cx="220" cy="276" fill={ink(2)} />
        <text x="220" y="264" fill={ink(2)} stroke="none">
          {zh ? '事件' : 'Events'}
        </text>
      </g>
    </g>
  )
}

function Feature({ marker, accent }: Props) {
  return (
    <>
      <path d="M73 175 215 75 409 148 409 238 264 338 73 260Z" fill={paper} />
      <path
        d="M73 175 264 248 409 148 215 75Z"
        fill={marker === 0 ? accent : paper}
        fillOpacity={marker === 0 ? 0.29 : 1}
      />
      <path
        d="M264 248V338M73 175 264 248 409 148M215 75V162L73 260M215 162 409 238"
        stroke={marker === 1 ? accent : 'currentColor'}
        strokeDasharray="9 4"
        strokeWidth="2.5"
      />
      {[0, 1].map(i => (
        <g
          transform={'translate(' + (190 + i * 98) + ' ' + (144 + i * 37) + ')'}
          key={i}
          stroke={marker === 2 ? accent : 'currentColor'}
        >
          <path d="M-39 0V87a39 21 0 0 0 78 0V0" strokeDasharray="6 5" />
          <ellipse rx="39" ry="21" fill={paper} />
          <ellipse
            rx="30"
            ry="15"
            fill={marker === 2 ? accent : 'currentColor'}
            fillOpacity=".38"
          />
          <path
            d="M-50 0H50M0-37V119M-32 11Q0-12 32 11"
            strokeDasharray="8 5 1 5"
          />
        </g>
      ))}
      <path
        d="M88 280 65 301M249 344 231 367M67 296 238 362M62 300 72 292M232 366 243 358M330 140 385 66H437"
        stroke={accent}
      />
      {[
        [73, 175],
        [264, 248],
        [409, 148],
        [409, 238],
        [215, 75],
        [264, 338],
        [73, 260]
      ].map(([x, y]) => (
        <circle
          key={x + '-' + y}
          cx={x}
          cy={y}
          r={marker === 1 ? 6 : 3}
          fill={marker === 1 ? accent : paper}
        />
      ))}
    </>
  )
}

const graphKeys: Record<string, string[]> = {
  '13': ['CLOUD', 'NODES', 'OPS'],
  '10': ['TRAIN', 'METRIC', 'SERVE'],
  '09': ['INTAKE', 'DATA', 'SVG'],
  '08': ['GTK3', 'BUILD', 'WIN'],
  '06': ['ROUTE', 'CODE', 'API']
}

function Part({ name }: { name: string }) {
  switch (name) {
    case 'CLOUD':
      return (
        <path d="M-41 13C-64 4-47-18-32-17A30 30 0 0 1 24-24C48-32 60-6 44 12ZM-24 30H27M-15 20V30M13 20V30" />
      )
    case 'NODES':
      return (
        <>
          {[-31, -8, 15].map(y => (
            <g transform={'translate(0 ' + y + ')'} key={y}>
              <rect x="-42" width="84" height="18" />
              <path d="M-23 6V12M-17 6V12M-11 6V12M-5 6V12M1 6V12M7 6V12" />
              <circle r="3" cx="29" cy="9" />
            </g>
          ))}
        </>
      )
    case 'OPS':
      return (
        <>
          {[-25, 0, 25].map((x, i) => (
            <g key={x}>
              <path d={'M' + x + ' -33V33'} />
              <rect
                x={x - 6}
                y={[-19, 7, -6][i]}
                width="12"
                height="13"
                fill={paper}
              />
            </g>
          ))}
        </>
      )
    case 'TRAIN':
      return (
        <g>
          {[-25, 0, 25].map(y => (
            <g key={y}>
              {[-25, 0, 25].map(v => (
                <path
                  key={v}
                  d={'M-32 ' + y + ' L0 ' + v + ' 32 ' + y}
                  opacity=".5"
                />
              ))}
              {[-32, 0, 32].map(x => (
                <circle key={x} cx={x} cy={y} r={5} fill={paper} />
              ))}
            </g>
          ))}
        </g>
      )
    case 'METRIC':
      return (
        <path d="M-41-35V30H44M-34-25-26 1-15-10-5 9 3 2 12 15 19 10 28 19 40 21M-34 26-17 18-11 4-7 7 4-20 15-12 24-22 39-26" />
      )
    case 'SERVE':
      return (
        <path d="M-43 0H-18M17 0H43M33-9 43 0 33 9M0-23 19-12V12L0 23-19 12V-12ZM-19-12 0 0 19-12M0 0V23M-30-25H-40V-15M30 25H40V15" />
      )
    case 'INTAKE':
      return (
        <path d="M-27-35H10L26-18V35H-27ZM10-34V-18H26M-14-6H15M-14 5H15M-14 16H3M-47 2H-20M-38-7-29 2-38 10" />
      )
    case 'DATA':
      return (
        <path d="M-41-29H41V29H-41ZM-41-13H41M-41 1H41M-41 15H41M-17-29V29M13-29V29M-36-21H-21" />
      )
    case 'SVG':
      return (
        <>
          <circle r={32} strokeDasharray="5 3" />
          <path d="M-43 29C-17-35 15-37 41 25M-43 29-17-35M41 25 15-37M-21-39H-13V-31H-21ZM11-41H19V-33H11ZM-47 25H-39V33H-47ZM37 21H45V29H37Z" />
        </>
      )
    case 'BUILD':
      return (
        <path d="M-41-34H0V-10H-41ZM-41 10H0V34H-41ZM0-23H13V23H0M13 0H43M35-8 43 0 35 8M-33-22H-8M-33 22H-8" />
      )
    case 'GTK3':
    case 'WIN':
      return (
        <path
          d={
            name === 'GTK3'
              ? 'M-43-32H43V32H-43ZM-43-17H43M-34-25H-31M-26-25H-23M-32-5H-16V20H-32ZM-4-4H29M-4 6H16M-4 18H30'
              : 'M-43-30H43V20H-43ZM-19 32H19M0 20V32M-17-15 15-20V11L-17 7ZM-17-4H15M-3-17V9'
          }
        />
      )
    case 'ROUTE':
      return (
        <path d="M-46 0H-2V-26H40M-2 0H40M-2 0V26H40M31-34 40-26 31-18M31-8 40 0 31 8M31 18 40 26 31 34" />
      )
    case 'CODE':
      return (
        <path
          d="M-23-19-42 0-23 19M21-19 40 0 21 19M10-33-10 33"
          strokeWidth="5"
        />
      )
    default:
      return (
        <path d="M-40-26Q-19-34 0-22 19-34 40-26V29Q19 20 0 32-19 20-40 29ZM0-22V32M-30-14-10-11M-30-4-10-1M-30 6-10 9M10-11 30-14M10-1 30-4" />
      )
  }
}
export function Systems(props: Props) {
  const { id, marker, accent } = props
  if (id === '15') return <Gateway {...props} />
  if (id === '12') return <Feature {...props} />
  return (
    <g>
      <path
        d="M97 216V126H383V216M240 250V311H97V254M240 311H383V254"
        strokeDasharray="8 5"
      />
      {graphKeys[id]?.map((name, i) => {
        const active = marker === i
        const ink = active ? accent : 'currentColor'
        const x = 97 + i * 143,
          y = i === 1 ? 124 : 213
        return (
          <Fragment key={name}>
            <g transform={'translate(' + x + ' ' + y + ')'} stroke={ink}>
              <path
                d="M-59-56H46L60-42V58H-59Z"
                fill={paper}
                strokeWidth={active ? 3 : 1.6}
              />
              <rect
                x={-54}
                y={-49}
                width={108}
                height={98}
                fill={ink}
                fillOpacity={active ? 0.12 : 0.03}
                stroke="none"
              />
              <path d="M-59 56-68 63H54L60 58M-68 63V-46L-59-56M-56-45H-32M35 45H54" />
              <g strokeWidth={2.2}>
                <Part name={name} />
              </g>
              <path d="M-37 66V85M40 66V85M-42 79H45" strokeDasharray="3 3" />
              <text
                y={102}
                textAnchor="middle"
                stroke="none"
                fill={ink}
                fontWeight="bold"
                fontSize={16}
                fontFamily="var(--mono)"
              >
                0{i + 1} / {name}
              </text>
            </g>
            <circle
              r={6}
              cx={x}
              cy={i === 1 ? 311 : 126}
              fill={ink}
              stroke={paper}
            />
          </Fragment>
        )
      })}
    </g>
  )
}
