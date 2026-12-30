import type { Locale } from '@/lib/locale'
import { tagName } from './tags'

type Weights = readonly [
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number
]

// Curated 0–10 affinities, in the same order in both languages.
const axes = {
  zh: [
    '算法',
    '体系结构',
    '系统软件',
    '网络',
    '数据管理',
    '人工智能',
    '图形学',
    '人机交互',
    '开发工具'
  ],
  en: [
    'Algorithms',
    'Architecture',
    'Systems',
    'Networking',
    'Data',
    'AI',
    'Graphics',
    'HCI',
    'Dev tools'
  ]
}
const vue: Weights = [1, 0, 1, 1, 4, 0, 2, 10, 6]
const weights: Record<string, Weights> = {
  Vue: vue,
  'Vue.js': vue,
  'Vue 3': vue,
  Pinia: [2, 0, 0, 0, 9, 0, 0, 5, 7],
  'Ant Design Vue': [0, 0, 0, 0, 2, 0, 4, 10, 4],
  Vuetify: [0, 0, 0, 0, 1, 0, 5, 10, 4],
  CSS: [1, 0, 0, 0, 0, 0, 6, 10, 2],
  GTK3: [1, 1, 6, 0, 1, 0, 5, 10, 4],
  'Icon font': [1, 0, 0, 0, 0, 0, 8, 7, 2],
  'Three.js': [7, 5, 1, 0, 2, 0, 10, 5, 4],
  TresJS: [5, 4, 1, 0, 2, 0, 10, 7, 5],
  SVG: [5, 1, 0, 0, 3, 0, 10, 6, 2],
  STEP: [3, 0, 0, 0, 9, 0, 8, 0, 3],
  OCCT: [10, 3, 2, 0, 5, 0, 10, 2, 6],
  Godot: [6, 5, 4, 3, 3, 2, 9, 7, 9],
  'Node.js': [2, 2, 8, 8, 3, 0, 0, 0, 6],
  Fastify: [1, 0, 3, 10, 4, 0, 0, 0, 7],
  Flask: [1, 0, 2, 9, 4, 0, 0, 1, 7],
  WebSocket: [2, 1, 4, 10, 2, 0, 0, 1, 2],
  SSE: [1, 0, 3, 10, 3, 0, 0, 1, 2],
  noVNC: [3, 2, 6, 10, 1, 0, 5, 8, 3],
  Swagger: [1, 0, 0, 8, 6, 0, 1, 3, 10],
  Vite: [3, 1, 3, 4, 1, 0, 0, 3, 10],
  'Cross-compilation': [5, 10, 9, 0, 0, 0, 0, 0, 10]
}

// Fixed reference directions keep existing colors stable when tags are added.
const anchors: [hue: number, direction: Weights][] = [
  [166, [1, 0, 1, 1, 2, 0, 3, 10, 5]], // Interfaces
  [44, [7, 4, 1, 0, 2, 0, 10, 5, 4]], // Graphics
  [251, [1, 1, 3, 10, 3, 0, 0, 1, 3]], // Networking
  [192, [2, 0, 0, 0, 10, 0, 0, 2, 3]], // Data
  [305, [3, 1, 3, 4, 2, 0, 0, 2, 10]], // Developer tools
  [346, [4, 9, 10, 0, 0, 0, 0, 0, 6]], // Systems
  [90, [3, 4, 2, 0, 3, 10, 0, 1, 3]] // AI
]

function domainHue(vector: Weights) {
  const length = Math.hypot(...vector)
  if (!length) return 0
  let x = 0
  let y = 0
  // Blend nearby directions on the hue circle, including across 0°.
  for (const [degrees, axis] of anchors) {
    const dot = axis.reduce((sum, value, i) => sum + value * vector[i], 0)
    const similarity = dot / (length * Math.hypot(...axis))
    const weight = Math.exp(15 * (similarity - 1))
    const radians = (degrees * Math.PI) / 180
    x += weight * Math.cos(radians)
    y += weight * Math.sin(radians)
  }
  return (Math.atan2(y, x) * 180) / Math.PI
}

function palette(vector: Weights) {
  const hue = domainHue(vector)
  return [0, 3, 6].map(start => {
    const values = vector.slice(start, start + 3)
    const peak = Math.max(...values) / 10
    if (!peak) return { start, values, color: '#c5c9c5' }

    // A strong individual axis still reads clearly next to a broad group.
    const strength =
      0.68 * peak + 0.32 * (Math.hypot(...values) / Math.sqrt(300))
    const lightness = (83 - 22 * strength).toFixed(2)
    const chroma = (0.023 + 0.137 * strength ** 0.8).toFixed(4)
    const angle = (hue + 1.12 * (values[2] - values[0])).toFixed(2)
    return {
      start,
      values,
      color: `oklch(${lightness}% ${chroma} ${angle})`
    }
  })
}

const palettes = new Map(
  Object.entries(weights).map(
    ([tag, vector]) => [tag, palette(vector)] as const
  )
)

export function ProjectTag({ tag, lang }: { tag: string; lang: Locale }) {
  const groups = palettes.get(tag)
  const label = tagName(lang, tag)
  if (!groups) return <span>{label}</span>

  const title = [
    lang === 'zh' ? '学科权重示意（0–10）' : 'Illustrative weights (0–10)',
    ...groups.map(({ start, values }) =>
      values.map((v, i) => axes[lang][start + i] + ' ' + v).join(' / ')
    )
  ].join('\n')
  return (
    <span className="project-tag" title={title}>
      <i aria-hidden="true">
        {groups.map(({ color }, i) => (
          <b key={i} style={{ backgroundColor: color }} />
        ))}
      </i>
      {label}
    </span>
  )
}
