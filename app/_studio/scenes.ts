import type { Copy, Domain } from '@/lib/locale'
import earth from './geometry/earth.json'
import habitat from './geometry/habitat.json'
import cyber from './geometry/cyber.json'
import magic from './geometry/magic.json'
import valhalla from './geometry/valhalla.json'

export const themes = [
  'summit',
  'harbor',
  'habitat',
  'valhalla',
  'earth',
  'city',
  'cyber',
  'magic'
] as const
export type Theme = (typeof themes)[number]
export const initialTheme: Theme = 'harbor'
export const props = [
  'lamp',
  'taskLight',
  'cat',
  'engineering',
  'games',
  'papers'
] as const
export const layers = ['vista', 'room', 'frame', 'desk', ...props] as const
export type Slot = (typeof layers)[number]
export type Rect = readonly number[]
type Part = {
  src: string
  rect: Rect
  // Artwork-specific animation is opt-in for replacement parts.
  animated?: boolean
  hit?: Rect
  screen?: Rect
  filter?: string
}
export type Scene = Record<Exclude<Slot, 'taskLight'>, Part> & {
  taskLight?: Part
}

export const names: Record<Theme, Copy> = {
  summit: ['雪山观测站', 'Alpine'],
  harbor: ['海港发射场', 'Spaceport'],
  earth: ['落日工坊', 'Sunset'],
  city: ['霓虹都市', 'Neon City'],
  habitat: ['环形栖居地', 'Habitat'],
  cyber: ['赛博雨城', 'Rain City'],
  magic: ['星月魔塔', 'Moonspire'],
  valhalla: ['英灵殿长厅', 'Valhalla']
}
export const objects = {
  engineering: { slot: 'engineering', label: ['工程与图形', 'Engineering'] },
  games: { slot: 'games', label: ['游戏设计', 'Games'] },
  collection: { slot: 'cat', label: ['猫的收藏', 'Collection'] },
  papers: { slot: 'papers', label: ['论文工作', 'Research'] }
} as const satisfies Record<Domain, { slot: Slot; label: Copy }>

// Coordinates (x, y, width, height) share the illustrator's 1672 × 941 canvas.
// Keep interaction geometry with the art. A replacement defaults to its bounds.
function assemble(
  theme: Theme,
  geometry: Partial<Record<Slot, Rect>>,
  screen: Rect,
  overrides: Partial<Record<Slot, Part>> = {}
): Scene {
  const parts = {} as Scene
  for (const slot of layers) {
    const rect = geometry[slot]
    if (rect)
      parts[slot] = {
        src: '/studio/scenes/' + theme + '/' + slot + '.webp',
        rect,
        animated: true
      }
  }
  parts.engineering.screen = screen
  if (theme === 'cyber') parts.games.hit = [520, 414, 640, 366]
  return { ...parts, ...overrides }
}

// The workshop variants share an illustration grid. The sky number selects
// that panorama's own landmarks and seasonal motion in the painter.
export const workshopSkies = {
  earth: 0,
  city: 1,
  summit: 2,
  harbor: 3
} as const
export type Workshop = keyof typeof workshopSkies
export function isWorkshop(theme: Theme): theme is Workshop {
  return Object.hasOwn(workshopSkies, theme)
}

type Variant = Exclude<Workshop, 'earth'>
const tones: Partial<Record<Slot, Record<Variant, string>>> = {
  room: {
    summit: 'saturate(.53) hue-rotate(214deg) brightness(1.4)',
    harbor: 'saturate(.86) brightness(1.12)',
    city: 'hue-rotate(274deg) saturate(1.4) brightness(.84)'
  },
  frame: {
    summit: 'hue-rotate(205deg) brightness(1.5)',
    harbor: 'saturate(.6) brightness(1.2)',
    city: 'hue-rotate(260deg) saturate(1.4)'
  },
  desk: {
    summit: 'hue-rotate(197deg) saturate(.5) brightness(1.46)',
    harbor: 'hue-rotate(164deg) saturate(.46) brightness(1.23)',
    city: 'hue-rotate(279deg) saturate(1.3) brightness(.9)'
  },
  engineering: {
    summit: 'saturate(.4) hue-rotate(190deg) brightness(1.22)',
    harbor: 'saturate(.8) brightness(1.1)',
    city: 'hue-rotate(259deg) brightness(.82) saturate(1.5)'
  },
  games: {
    summit: 'hue-rotate(193deg) saturate(.6) brightness(1.3)',
    harbor: 'hue-rotate(172deg) saturate(.8) brightness(1.2)',
    city: 'hue-rotate(272deg) saturate(1.4)'
  },
  cat: {
    summit: 'brightness(1.34) sepia(.55) hue-rotate(185deg)',
    harbor: 'brightness(1.12) hue-rotate(42deg)',
    city: 'hue-rotate(280deg) brightness(.92)'
  },
  papers: {
    summit: 'hue-rotate(183deg) saturate(.55) brightness(1.08)',
    harbor: 'saturate(.66) brightness(1.07)',
    city: 'hue-rotate(264deg) saturate(.72) brightness(.92)'
  },
  lamp: {
    summit: 'saturate(.38) hue-rotate(177deg) brightness(1.26)',
    harbor: 'saturate(1.4) hue-rotate(-18deg)',
    city: 'hue-rotate(150deg) brightness(1.1)'
  }
}

function workshop(
  theme: Workshop,
  overrides: Partial<Record<Slot, Part>> = {}
): Scene {
  const parts = assemble('earth', earth, [244, 422, 184, 156])
  if (theme !== 'earth') {
    parts.vista.src = '/studio/' + theme + '.webp'
    for (const key of layers) {
      const part = parts[key]
      if (part) part.filter = tones[key]?.[theme]
    }
  }
  return { ...parts, ...overrides }
}

export const scenes: Record<Theme, Scene> = {
  summit: workshop('summit'),
  harbor: workshop('harbor'),
  earth: workshop('earth'),
  city: workshop('city'),
  habitat: assemble('habitat', habitat, [186, 454, 196, 164]),
  cyber: assemble('cyber', cyber, [257, 407, 178, 146]),
  magic: assemble('magic', magic, [205, 406, 225, 225]),
  valhalla: assemble('valhalla', valhalla, [184, 474, 178, 178])
}

export function localSeason(date: Date | null) {
  const month = (date?.getMonth() ?? 0) + 1
  return month < 3 || month === 12 ? 3 : month < 6 ? 0 : month < 9 ? 1 : 2
}
