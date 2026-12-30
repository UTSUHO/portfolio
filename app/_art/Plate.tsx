'use client'

import { memo, useEffect, useId, useRef, type CSSProperties } from 'react'
import type { Locale } from '@/lib/locale'
import { read } from '../_shared/location'
import { Systems } from './Systems'
import { Mechanical } from './mesh/Mechanical'
import { Compute } from './mesh/Compute'
import { Software } from './mesh/Software'
import './mesh/mesh.css'

const scenes: Record<string, typeof Mechanical> = {
  '11': Mechanical,
  '12': Mechanical,
  '14': Systems,
  '15': Systems,
  '13': Compute,
  '10': Compute,
  '09': Software,
  '08': Software,
  '06': Software
}
const faces = {
  'ice-face': ['#387daa', '#1c537c', '#0d2e49'],
  'mint-face': ['#4ec3b3', '#197080', '#123852'],
  'gold-face': ['#ffbc68', '#c36b39', '#723834'],
  'violet-face': ['#8479de', '#52499c', '#223766'],
  steel: [
    '#123557',
    '#286690',
    '#183e64',
    '#367696',
    '#0c2a45',
    '#184064',
    '#265e81'
  ]
}

export const Plate = memo(function Plate({
  id,
  marker = 0,
  label,
  className = 'monitor',
  still = false
}: {
  id: string
  lang: Locale
  marker?: number
  label: string
  className?: string
  still?: boolean
}) {
  const ref = useRef<SVGSVGElement>(null)
  const prefix = 'wire-' + useId().replace(/[^a-zA-Z0-9_-]/g, '') + '-'
  const Scene = scenes[id]
  useEffect(() => {
    const node = ref.current
    if (still || !node || (!node.closest('.studio') && read('pause') === '1'))
      return
    const observer = new IntersectionObserver(([entry]) => {
      node.toggleAttribute('data-running', entry.isIntersecting)
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [still])
  if (!Scene) return null

  const paints = Object.fromEntries(
    Object.keys(faces).map(name => ['--' + name, 'url(#' + prefix + name + ')'])
  ) as CSSProperties
  return (
    <svg
      ref={ref}
      className={'wire-plate ' + (still ? 'mesh-still' : className)}
      style={paints}
      viewBox={still ? '24 -77 432 540' : '0 0 480 386'}
      preserveAspectRatio={still ? 'xMidYMid slice' : 'xMidYMid meet'}
      role={still ? undefined : 'img'}
      aria-label={label || undefined}
      aria-hidden={still || undefined}
      fill="none"
      stroke="none"
      strokeLinejoin="round"
    >
      <defs>
        {Object.entries(faces).map(([name, colors]) => (
          <linearGradient
            key={name}
            id={prefix + name}
            x2="100%"
            y2={name === 'steel' ? '0%' : '85%'}
          >
            {colors.map((color, i) => (
              <stop
                key={i}
                offset={i / (colors.length - 1)}
                stopColor={color}
              />
            ))}
          </linearGradient>
        ))}
      </defs>
      <g stroke="var(--ice)" opacity=".52" strokeWidth={still ? 2 : 1}>
        <path
          d="M25 193H455M240 15V371"
          strokeDasharray="10 6 1 6"
          opacity=".56"
        />
        <path
          d={
            still
              ? 'M48 8H68M58 -2V18M412 8H432M422 -2V18M48 378H68M58 368V388M412 378H432M422 368V388'
              : 'M22 42H44M33 31V53M436 42H458M447 31V53M22 345H44M33 334V356M436 345H458M447 334V356'
          }
        />
      </g>
      <Scene id={id} marker={marker} />
    </svg>
  )
})
