import 'server-only'
import { workById, type Work } from './works'
import { getLibraryEntryBySlug, type LibraryRecord } from './library'
import { getNoteBySlug, type NoteEntry } from './notes'
import type { ContentType, RelatedRef } from './related'

export type RelatedItem =
  | { type: 'project'; data: Work }
  | { type: 'library'; data: LibraryRecord }
  | { type: 'note'; data: NoteEntry }

export function resolveRelated(refs: RelatedRef[]): RelatedItem[] {
  return refs.map((ref): RelatedItem => {
    switch (ref.type) {
      case 'project':
        return { type: 'project', data: workById(ref.key) }
      case 'library': {
        const data = getLibraryEntryBySlug(ref.key)
        if (!data) throw new Error('Missing library item ' + ref.key)
        return { type: 'library', data }
      }
      case 'note': {
        const data = getNoteBySlug(ref.key)
        if (!data) throw new Error('Missing note ' + ref.key)
        return { type: 'note', data }
      }
    }
  })
}

export function getRelatedLabel(type: ContentType): string {
  switch (type) {
    case 'project':
      return 'PROJECT'
    case 'library':
      return 'ARCHIVE'
    case 'note':
      return 'NOTE'
  }
}
