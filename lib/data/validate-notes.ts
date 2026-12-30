import type { InlineText, NoteEntry } from './types/notes'

function empty(value: InlineText) {
  if (typeof value === 'string') return !value.trim()
  return (
    !value.length ||
    value.some(part => {
      if (typeof part === 'string') return !part.length
      if ('href' in part) {
        if (!part.label.trim() || !URL.canParse(part.href)) return true
        const url = new URL(part.href)
        return url.protocol !== 'https:' || !!url.username || !!url.password
      }
      return !('strong' in part ? part.strong : part.code).trim()
    })
  )
}

// The seven archived drafts keep their old format, outside this list.
export function validateNotes(notes: NoteEntry[]) {
  const slugs = new Set<string>()
  for (const note of notes) {
    const fail = (reason: string) => {
      throw new Error('Note ' + note.slug + ' — ' + reason)
    }
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(note.slug) || slugs.has(note.slug))
      fail('invalid or duplicate slug')
    slugs.add(note.slug)
    const iso = note.date.replaceAll('.', '-')
    const date = new Date(iso)
    if (
      !/^\d{4}\.\d{2}\.\d{2}$/.test(note.date) ||
      !Number.isFinite(+date) ||
      date.toISOString().slice(0, 10) !== iso
    )
      fail('invalid date')
    if (!Number.isInteger(note.minutes) || note.minutes < 1)
      fail('invalid reading time')
    if (note.title.length !== 1 || note.excerpt.length !== 1)
      fail('published notes must have Chinese metadata only')
    if (
      [note.title[0], note.excerpt[0], ...note.tags].some(empty) ||
      new Set(note.tags).size !== note.tags.length
    )
      fail('empty metadata or duplicate tag')
    if (!note.sections.length || note.sections[0].level === 3)
      fail('missing opening section')
    const ids = new Set<string>()
    for (const [i, section] of note.sections.entries()) {
      const { id } = section
      if (!/^section-[1-9]\d*$/.test(id) || ids.has(id))
        fail('invalid or duplicate anchor ' + id)
      ids.add(id)
      if (section.title.length !== 1 || section.en)
        fail('published sections must be Chinese only at ' + id)
      if (empty(section.title[0])) fail('missing heading ' + id)
      const group = section.level !== 3 && note.sections[i + 1]?.level === 3
      if (!section.zh.length && !group) fail('missing body at ' + id)
      for (const block of section.zh) {
        if (typeof block === 'string') {
          if (empty(block)) fail('empty paragraph at ' + id)
        } else if ('items' in block) {
          if (!block.items.length || block.items.some(empty))
            fail('empty list or item at ' + id)
        } else if (block.type === 'figure') {
          if (
            empty(block.alt) ||
            !/^\/images\/notes\/[\w-]+(?:\/[\w-]+)*\.(?:png|jpe?g|webp|avif)$/i.test(
              block.src
            )
          )
            fail('invalid figure at ' + id)
        } else if (empty(block.text)) fail('empty text at ' + id)
      }
    }
  }
}
