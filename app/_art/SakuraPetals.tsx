'use client'

import { useEffect, useRef } from 'react'
import { read } from '../_shared/location'

// Starting x, drop time, initial offset, petal size. Keep the title clear.
const petals = [
  [34, 12, 2.1, 0.8],
  [64, 9.6, 6.5, 1],
  [130, 14.5, 7, 0.72],
  [50, 15, 13.8, 0.68],
  [226, 11.8, 3.1, 0.87],
  [298, 14, 10.6, 0.77],
  [322, 10, 4.8, 1],
  [281, 16.4, 0.8, 0.64]
]

export function SakuraPetals() {
  const layer = useRef<SVGSVGElement>(null)
  useEffect(() => {
    const svg = layer.current
    if (!svg || read('pause') === '1') return
    const observer = new IntersectionObserver(([entry]) => {
      svg.toggleAttribute('data-drifting', entry.isIntersecting)
    })
    observer.observe(svg)
    return () => observer.disconnect()
  }, [])

  return (
    <svg
      ref={layer}
      className="sakuraPetals"
      viewBox="0 0 350 495"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sakuraPink" x1="0" y1="0" x2="0.6" y2="1">
          <stop stopColor="#ffedf3" />
          <stop offset=".48" stopColor="#ffb3ce" />
          <stop offset="1" stopColor="#ef709e" />
        </linearGradient>
      </defs>
      {petals.map(([x, duration, offset, size]) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <g
            style={{
              animationDuration: duration + 's',
              animationDelay: -offset + 's'
            }}
          >
            <g transform={`scale(${size})`}>
              <path
                fill="url(#sakuraPink)"
                d="M0 7C-4 4-6-3-2-7L0-4.5 2.4-6.8C6-2 4 4 0 7Z"
                style={{
                  animationDuration: duration * 0.32 + 's',
                  animationDelay: -offset + 's'
                }}
              />
            </g>
          </g>
        </g>
      ))}
    </svg>
  )
}
