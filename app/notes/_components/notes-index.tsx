import { notes } from '@/lib/data/notes'
import type { Locale } from '@/lib/locale'
import { ArchiveShell } from '@/app/_archive/ArchiveShell'
import SearchIndex from '@/app/_archive/SearchIndex'
import { IndexHeading, IndexRule } from '@/app/_shared/IndexHeading'

export default function NotesIndex({ lang }: { lang: Locale }) {
  if (!notes.length) {
    return (
      <ArchiveShell lang={lang} path="/notes">
        <div className="folioIndex archive-index">
          <IndexHeading lang={lang} section="notes" />
          <IndexRule />
          <p className="no-entries">
            {lang === 'zh' ? '暂无公开笔记。' : 'No notes published yet.'}
          </p>
        </div>
      </ArchiveShell>
    )
  }
  const entries = notes.map((note, i) => ({
    slug: note.slug,
    title: note.title[0],
    description: note.excerpt[0],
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
