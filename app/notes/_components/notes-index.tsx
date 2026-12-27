import { notes } from '@/lib/data/notes'
import { word, type Locale } from '@/lib/locale'
import SearchIndex from '@/app/_archive/SearchIndex'

export default function NotesIndex({ lang }: { lang: Locale }) {
  const entries = notes.map((note, i) => ({
    slug: note.slug,
    title: word(lang, note.title),
    description: word(lang, note.excerpt),
    number: String(notes.length - i).padStart(2, '0'),
    category: note.category,
    tags: note.tags,
    type: 'note',
    minutes: note.minutes,
    date: note.date,
    plate: note.plate
  }))
  return <SearchIndex lang={lang} entries={entries} notes />
}
