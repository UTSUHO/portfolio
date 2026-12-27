import { type Locale, local, pathFor, word } from '@/lib/locale'
import { headingsFor, NoteBody } from './blocks'
import { getAdjacentNotes, type NoteEntry } from '@/lib/data/notes'
import { NotePlate } from '@/app/_archive/NotePlate'
import { IndexRule } from '@/app/_shared/IndexHeading'
import { ArchiveShell } from '@/app/_archive/ArchiveShell'
import { category, tagName } from '@/app/_archive/tags'
import NoteReader from './note-reader'
import RelatedLinks from '@/app/components/related-links'
import './article.css'

export default function Article({
  lang,
  note
}: {
  lang: Locale
  note: NoteEntry
}) {
  const adjacent = getAdjacentNotes(note.slug)
  const zh = lang === 'zh'
  const headings = headingsFor(note.sections, lang)
  return (
    <ArchiveShell lang={lang} path={'/notes/' + note.slug}>
      <article className="notebook-page">
        <header className="reader-heading">
          <div>
            <span className="serial">
              {category(lang, note.category)}　/　
              <time dateTime={note.date.replaceAll('.', '-')}>{note.date}</time>
              　/　
              {note.minutes + (zh ? ' 分钟' : ' min read')}
            </span>
            <h1>{word(lang, note.title)}</h1>
            <p>{word(lang, note.excerpt)}</p>
          </div>
          <div className="notePrint">
            <NotePlate plate={note.plate} />
          </div>
        </header>
        <IndexRule />
        <NoteReader lang={lang} headings={headings}>
          <div className="text-column">
            <NoteBody sections={note.sections} lang={lang} />
            <div className="reader-tags">
              {note.tags.map(t => (
                <a
                  key={t}
                  href={pathFor(lang, '/notes?tag=' + encodeURIComponent(t))}
                >
                  # {tagName(lang, t)}
                </a>
              ))}
            </div>
            <RelatedLinks refs={note.related} lang={lang} />
          </div>
        </NoteReader>
      </article>
      <nav
        className="article-jumps"
        aria-label={zh ? '相邻笔记' : 'Adjacent notes'}
      >
        {[adjacent.prev, adjacent.next].map((n, i) =>
          n ? (
            <a key={n.slug} href={pathFor(lang, '/notes/' + n.slug)}>
              <span>
                {i
                  ? local(lang, '下一篇 →', 'Next →')
                  : local(lang, '← 上一篇', '← Previous')}
              </span>
              <strong>{word(lang, n.title)}</strong>
            </a>
          ) : (
            <div key={i} />
          )
        )}
      </nav>
    </ArchiveShell>
  )
}
