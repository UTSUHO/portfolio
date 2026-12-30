import type { RelatedRef } from '../related'

// A second field is accepted only to keep the withdrawn bilingual drafts intact.
type NoteText = readonly [string, string?]

export type NoteCategory =
  | 'Research'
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
  | Array<
      | string
      | { strong: string }
      | { code: string }
      | { label: string; href: `https://${string}` }
    >

export type NoteBlock =
  | string
  | { type: 'paragraph' | 'quote'; text: InlineText }
  | { type: 'list' | 'steps'; items: InlineText[] }
  | { type: 'code'; text: string; language?: string }
  | {
      type: 'figure'
      src: `/images/notes/${string}`
      width?: number
      height?: number
      alt: string
      caption?: string
    }

export interface NoteSection {
  id: `section-${number}`
  title: NoteText
  level?: 2 | 3
  zh: NoteBlock[]
  en?: NoteBlock[]
}

export interface NoteEntry {
  slug: string
  title: NoteText
  excerpt: NoteText
  date: string
  category: NoteCategory
  tags: string[]
  minutes: number
  plate: PlateName
  related: RelatedRef[]
  sections: NoteSection[]
}
