import 'server-only'
import { validateNotes } from './validate-notes'
import type { NoteEntry, NoteCategory } from './types/notes'
import agentInspectionRecords from './notebook/agent-inspection-records'
import agentSessionRecovery from './notebook/agent-session-recovery'
import ftgFrameData from './notebook/ftg-frame-data'
import sagaNarrativeOrder from './notebook/saga-narrative-order'

export type { NoteEntry, NoteCategory } from './types/notes'

// Explicit publication list. Raw diary files are never imported or enumerated.
export const notes: NoteEntry[] = [
  agentInspectionRecords,
  agentSessionRecovery,
  ftgFrameData,
  sagaNarrativeOrder
]

notes.sort(
  (a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug)
)
validateNotes(notes)

export const noteCategories: NoteCategory[] = [
  ...new Set(notes.map(note => note.category))
]
export const years = Array.from(
  new Set(notes.map(n => n.date.split('.')[0]))
).sort()

export const noteTags = Array.from(new Set(notes.flatMap(n => n.tags)))

export function getNoteBySlug(slug: string): NoteEntry | undefined {
  return notes.find(n => n.slug === slug)
}

export function getAdjacentNotes(slug: string): {
  prev: NoteEntry | null
  next: NoteEntry | null
} {
  const index = notes.findIndex(n => n.slug === slug)
  if (index === -1) return { prev: null, next: null }
  return {
    prev: index > 0 ? notes[index - 1] : null,
    next: index < notes.length - 1 ? notes[index + 1] : null
  }
}

export function getNotesByCategory(category: NoteCategory): NoteEntry[] {
  return notes.filter(n => n.category === category)
}

export function getNotesByYear(year: string): NoteEntry[] {
  return notes.filter(n => n.date.startsWith(year))
}

export function getNotesByTag(tag: string): NoteEntry[] {
  return notes.filter(n => n.tags.includes(tag))
}
