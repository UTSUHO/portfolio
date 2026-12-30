import { headingsFor, NoteBody } from './blocks'
import { getAdjacentNotes, type NoteEntry } from '@/lib/data/notes'
import { NotePlate } from '@/app/_archive/NotePlate'
import { IndexRule } from '@/app/_shared/IndexHeading'
import { ArchiveShell } from '@/app/_archive/ArchiveShell'
import { category, tagName } from '@/app/_archive/tags'
import NoteReader from './note-reader'
import RelatedLinks from '@/app/components/related-links'
import './article.css'

export default function Article({ note }: { note: NoteEntry }) {
  const adjacent = getAdjacentNotes(note.slug)
  const headings = headingsFor(note.sections)
  return (
    <ArchiveShell lang="zh" path={'/notes/' + note.slug}>
      <article className="notebook-page">
        <header className="reader-heading">
          <div>
            <span className="serial">
              {category('zh', note.category)}　/　
              <time dateTime={note.date.replaceAll('.', '-')}>{note.date}</time>
              　/　
              {note.minutes} 分钟
            </span>
            <h1>{note.title[0]}</h1>
            <p>{note.excerpt[0]}</p>
          </div>
          <div className="notePrint">
            <NotePlate plate={note.plate} />
          </div>
        </header>
        <IndexRule />
        <NoteReader lang="zh" headings={headings}>
          <div className="text-column">
            <NoteBody sections={note.sections} />
            <div className="reader-tags">
              {note.tags.map(t => (
                <a key={t} href={'/notes?tag=' + encodeURIComponent(t)}>
                  # {tagName('zh', t)}
                </a>
              ))}
            </div>
            <RelatedLinks refs={note.related} />
          </div>
        </NoteReader>
      </article>
      <nav className="article-jumps" aria-label="相邻笔记">
        {[adjacent.prev, adjacent.next].map((n, i) =>
          n ? (
            <a key={n.slug} href={'/notes/' + n.slug}>
              <span>{i ? '下一篇 →' : '← 上一篇'}</span>
              <strong>{n.title[0]}</strong>
            </a>
          ) : (
            <div key={i} />
          )
        )}
      </nav>
    </ArchiveShell>
  )
}
