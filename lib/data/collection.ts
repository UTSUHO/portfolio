import type { Copy } from '@/lib/locale'
import { journalCovers, workById } from './works'

export type Volume = readonly [
  id: string,
  type: Copy,
  title: Copy,
  cover: 'dust' | `/${string}`
]

// The shelf, its return targets and its previous/next links use the same order.
export const collection: readonly Volume[] = [
  [
    'madarazakura',
    ['游戏汉化', 'Game localization'],
    ['东方斑樱', 'Madarazakura'],
    journalCovers.madarazakura
  ],
  [
    'touhou-m1-comedy-series',
    ['双语字幕', 'Subtitling'],
    ['Touhou M-1', 'Touhou M-1'],
    journalCovers['touhou-m1-comedy-series']
  ],
  [
    '1984-dust-jacket-design',
    ['设计习作', 'Book design'],
    ['1984 书衣', '1984 Jacket'],
    'dust'
  ]
]

export const collectionIds: readonly string[] = collection.map(([id]) => id)

export function collectionTurns(id: string, from: string | null) {
  if ((from ?? workById(id).domain) !== 'collection') return
  const index = collectionIds.indexOf(id)
  if (index < 0 || collection.length < 2) return
  return {
    index,
    previous: collection[index - 1],
    next: collection[index + 1]
  }
}
