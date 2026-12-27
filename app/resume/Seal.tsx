const points = [
  [0.0626, -0.41075],
  [-0.4397, 0.342],
  [-0.4848, -0.17365],
  [-0.1428, -0.76605],
  [0.5, -1],
  [0.42445, -0.58645]
]
export default function Seal() {
  const [hub, ...satellites] = points
  return (
    <svg viewBox="0 0 660 432" aria-hidden="true" fill="none">
      <circle cx={393} cy={209} r={195} fill="#e44a29" />
      {Array.from({ length: 8 }, (_, n) => (
        <rect
          key={n}
          x={140}
          y={258 + n * 19}
          width={472}
          height={3 + n * 1.6}
          fill="#f2efde"
        />
      ))}
      <g stroke="#151c2e" strokeWidth={3}>
        <path d="M0 215H629M286 0V432M24 42H58M41 25V59M601 42H635M618 25V59M24 388H58M41 371V405M601 388H635M618 371V405" />
        <g transform="translate(286 215) scale(181)" strokeWidth={0.022}>
          <circle r={1} strokeWidth={0.016} />
          {[0, 60, 120, 180, 240, 300].map(deg => (
            <g transform={'rotate(' + deg + ')'} key={deg}>
              <path d={'M' + hub.join(' ') + ' L.387025 -.15116'} />
              {satellites.map(([x, y], i) => (
                <g key={i}>
                  <line x1={hub[0]} y1={hub[1]} x2={x} y2={y} />
                  <path
                    d="M-.041 0-.021-.035H.021L.041 0 .021 .035H-.021Z"
                    transform={'translate(' + x + ' ' + y + ')'}
                    fill="#151c2e"
                    stroke="none"
                  />
                </g>
              ))}
              <path
                d="M-.05 0-.025-.043H.025L.05 0 .025 .043H-.025Z"
                transform={'translate(' + hub.join(' ') + ')'}
                fill="#ffe4a8"
              />
            </g>
          ))}
        </g>
      </g>
    </svg>
  )
}
