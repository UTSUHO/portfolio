import type { Copy } from '@/lib/locale'

export type GameShowcase = {
  id: string
  tab: Copy
  category: Copy
  subtitle: Copy
  synopsis: Copy
  preview: { kind: 'card' | 'tactics' } | { kind: 'cover'; image?: string }
  action?: Copy
}

// Order on the game table. The work owns its title, year and destination.
// Use a cover for a project without an interactive preview.
export const games: readonly GameShowcase[] = [
  {
    id: 'mead-of-poetry',
    tab: ['诗之蜜酒', 'Mead of Poetry'],
    category: ['策略桌游 · 2–4 人', 'Strategy · 2–4 players'],
    subtitle: ['MEAD OF POETRY', 'TABLETOP / 2023'],
    synopsis: [
      '你是寻找蜜酒的诗人。挑选诗句，编排韵律，触发修辞效果。先写完三节诗的人获胜。',
      'As a poet in search of mead, draft lines and arrange them to trigger poetic devices. Finish three stanzas first to win.'
    ],
    preview: { kind: 'card' }
  },
  {
    id: 'srpg',
    tab: ['SRPG', 'SRPG'],
    category: ['两人团队独立开发', 'Two-person indie team'],
    subtitle: ['GODOT / TACTICS', 'GODOT / TACTICS'],
    synopsis: [
      '同一名守卫，骑士要向前走三格，元素使可以原地施法。切换技能，看看他们各自在哪一格出手。',
      'Facing the same guard, the knight must move three hexes. The elementalist can cast from here. Switch skills to compare their positions.'
    ],
    preview: { kind: 'tactics' }
  }
]

export const gameIDs: readonly string[] = games.map(game => game.id)
export const gameDemos = { card: 'card', tactics: 'ice', cover: null } as const

export function gameDemoFor(id: string) {
  const game = games.find(entry => entry.id === id)
  return game ? gameDemos[game.preview.kind] : null
}
