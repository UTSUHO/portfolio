import type { Copy } from '../../locale'
import type { RelatedRef } from '../related'

export type NoteCategory =
  | 'Tech'
  | 'Life'
  | 'Thoughts'
  | 'Reading'
  | 'WebGL'
  | 'Systems'
  | 'Journal'

export type PlateName =
  | 'pass'
  | 'interface'
  | 'network'
  | 'landscape'
  | 'construction'
  | 'calendar'
  | 'cards'

export type InlineText =
  | string
  | Array<string | { strong: string } | { code: string }>

export type NoteBlock =
  | string
  | { type: 'paragraph' | 'quote'; text: InlineText }
  | { type: 'list' | 'steps'; items: InlineText[] }
  | { type: 'code'; text: string; language?: string }
  | {
      type: 'figure'
      src: `/images/notes/${string}`
      alt: string
      caption?: string
    }

export interface NoteSection {
  id: `section-${number}`
  title: Copy
  level?: 2 | 3
  zh: NoteBlock[]
  en: NoteBlock[]
}

export interface NoteEntry {
  slug: string
  title: Copy
  excerpt: Copy
  date: string
  category: NoteCategory
  tags: string[]
  minutes: number
  plate: PlateName
  related: RelatedRef[]
  sections: NoteSection[]
}
