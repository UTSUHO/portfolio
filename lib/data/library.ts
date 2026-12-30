import 'server-only'
import type { LibraryCategory, LibraryStatus, LibraryType } from './types'
import type { RelatedRef } from './related'
import { journalCovers, workById } from './works'
import type { ProjectRecord } from './records/types'
import srpg from './records/srpg'
import poetry from './records/mead-of-poetry'
import subtitles from './records/touhou-m1-comedy-series'
import humankind from './records/humankind'
import jacket from './records/1984-dust-jacket-design'
import cherry from './records/madarazakura'
export type {
  LibraryEntry,
  LibraryCategory,
  LibraryStatus,
  LibrarySection,
  LibraryHeroSlide
} from './types'

type RecordInfo = {
  id: string
  category: LibraryCategory
  type: LibraryType
  status: LibraryStatus
  tags: string[]
  thumbnail: string
  related: RelatedRef[]
  file: ProjectRecord
}
const entries: Record<string, RecordInfo> = {
  srpg: {
    id: 'lib-11',
    file: srpg,
    status: 'in-progress',
    category: 'Games',
    type: 'games',
    tags: ['Godot', 'SRPG'],
    thumbnail: '/images/contents/vegvisir.jpg',
    related: [{ type: 'library', key: 'mead-of-poetry' }]
  },
  'mead-of-poetry': {
    id: 'lib-07',
    file: poetry,
    status: 'published',
    category: 'Games',
    type: 'games',
    tags: ['Tabletop', 'Prototype'],
    thumbnail: '/studio/raven.webp',
    related: [
      { type: 'library', key: 'srpg' },
      { type: 'library', key: 'humankind' }
    ]
  },
  'touhou-m1-comedy-series': {
    id: 'lib-03',
    file: subtitles,
    status: 'published',
    category: 'Localization',
    type: 'library',
    tags: ['JA–ZH', 'Subtitles'],
    thumbnail: journalCovers['touhou-m1-comedy-series'],
    related: [
      { type: 'library', key: 'madarazakura' },
      { type: 'library', key: 'humankind' }
    ]
  },
  humankind: {
    id: 'lib-04',
    file: humankind,
    status: 'published',
    category: 'Games',
    type: 'essay',
    tags: ['Game review', 'Strategy'],
    thumbnail: '/images/contents/humankind.jpg',
    related: [
      { type: 'library', key: 'touhou-m1-comedy-series' },
      { type: 'library', key: '1984-dust-jacket-design' }
    ]
  },
  '1984-dust-jacket-design': {
    id: 'lib-02',
    file: jacket,
    status: 'published',
    category: 'Design',
    type: 'case-study',
    tags: ['Typography', 'Print'],
    thumbnail: '/studio/jacket.webp',
    related: [
      { type: 'library', key: 'humankind' },
      { type: 'library', key: 'mead-of-poetry' }
    ]
  },
  madarazakura: {
    id: 'lib-01',
    file: cherry,
    status: 'published',
    category: 'Localization',
    type: 'library',
    tags: ['JA–ZH', 'STG'],
    thumbnail: journalCovers.madarazakura,
    related: [
      { type: 'library', key: 'touhou-m1-comedy-series' },
      { type: 'library', key: 'srpg' }
    ]
  }
}

// Registration and order belong to the archive. A new work does not publish a file.
export type LibraryRecord = RecordInfo & {
  slug: string
  number: string
  date: string
}
const catalog = Object.entries(entries)
export const libraryEntries: LibraryRecord[] = catalog.map(
  ([slug, entry], i) => {
    const work = workById(slug)
    return {
      ...entry,
      slug,
      number: String(catalog.length - i).padStart(2, '0'),
      date: String(work.year)
    }
  }
)

export const libraryCategories = [
  ...new Set(libraryEntries.map(e => e.category))
]
export const libraryStatuses = [...new Set(libraryEntries.map(e => e.status))]

export function getLibraryEntryBySlug(slug: string): LibraryRecord | undefined {
  return libraryEntries.find(e => e.slug === slug)
}

export function getAdjacentLibraryEntries(slug: string): {
  prev: LibraryRecord | null
  next: LibraryRecord | null
} {
  const index = libraryEntries.findIndex(e => e.slug === slug)
  if (index === -1) return { prev: null, next: null }
  return {
    prev: index > 0 ? libraryEntries[index - 1] : null,
    next: index < libraryEntries.length - 1 ? libraryEntries[index + 1] : null
  }
}

export function getLibraryEntriesByCategory(
  category: LibraryCategory
): LibraryRecord[] {
  return libraryEntries.filter(e => e.category === category)
}

export function getLibraryEntriesByStatus(
  status: LibraryStatus
): LibraryRecord[] {
  return libraryEntries.filter(e => e.status === status)
}
