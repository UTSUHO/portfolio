import { type Locale, local, word } from '@/lib/locale'
import {
  getAdjacentLibraryEntries,
  type LibraryRecord
} from '@/lib/data/library'
import type { ReferenceTable } from '@/lib/data/records/types'
import { IndexRule } from '../_shared/IndexHeading'
import RelatedLinks from '../components/related-links'
import { ArchiveShell } from './ArchiveShell'
import { category } from './tags'
import { ProjectTag } from './ProjectTag'
import { AdjacentFileLink, LibraryLink, ProjectLink } from './ProjectLink'
import { Cover } from './Cover'
import { Foldout } from './Foldout'
import './project-file.css'

function Reference({
  table,
  lang,
  heading
}: {
  table: ReferenceTable
  lang: Locale
  heading: string
}) {
  return (
    <table className="file-table" aria-labelledby={heading}>
      <thead>
        <tr>
          {table.columns.map((column, i) => (
            <th key={i} scope="col">
              {word(lang, column)}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {table.rows.map((row, i) => (
          <tr key={i}>
            {row.map((cell, j) =>
              j === 0 ? (
                <th key={j} scope="row">
                  {word(lang, cell)}
                </th>
              ) : (
                <td key={j}>{word(lang, cell)}</td>
              )
            )}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default function ProjectFile({
  lang,
  entry
}: {
  lang: Locale
  entry: LibraryRecord
}) {
  const zh = lang === 'zh'
  const { file, slug } = entry
  const { resource, chapters } = file
  const { prev, next } = getAdjacentLibraryEntries(slug)
  const number = (n: number) => String(n + 1).padStart(2, '0')
  return (
    <ArchiveShell lang={lang} path={'/library/' + slug}>
      <article className="project-file" data-file={slug}>
        <header className="file-head">
          <div>
            <LibraryLink lang={lang} slug={slug} />
            <span>L{entry.number}</span>
            <span>{category(lang, entry.category)}</span>
          </div>
          <ProjectLink lang={lang} slug={slug} />
        </header>
        <IndexRule />
        <div className="file-reading">
          <div className="file-catalog">
            <Cover lang={lang} slug={slug} image={entry.thumbnail} />
            <dl>
              {[
                [local(lang, '版本', 'Edition'), word(lang, file.edition)],
                [local(lang, '职责', 'Role'), word(lang, file.role)],
                [local(lang, '状态', 'Status'), category(lang, entry.status)]
              ].map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
              <div>
                <dt>{local(lang, '标签', 'Tags')}</dt>
                <dd>
                  {entry.tags.map((tag, i) => (
                    <span key={tag}>
                      {i > 0 && ' · '}
                      <ProjectTag tag={tag} lang={lang} />
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
            {resource && (
              <a
                className="file-resource"
                href={resource.href}
                download={resource.download}
                target={resource.download ? undefined : '_blank'}
                rel="noreferrer"
              >
                {word(lang, resource.label)}{' '}
                <span aria-hidden="true">{resource.download ? '↓' : '↗'}</span>
              </a>
            )}
          </div>
          <div className="file-text">
            <div className="file-intro">
              <h1>{word(lang, file.title)}</h1>
              <p>{word(lang, file.summary)}</p>
            </div>
            <nav
              className="file-contents"
              aria-label={local(lang, '档案目录', 'File contents')}
            >
              {chapters.map((chapter, i) => (
                <a key={chapter.id} href={'#' + chapter.id}>
                  <b>{number(i)}</b>
                  {word(lang, chapter.heading)}
                </a>
              ))}
            </nav>
            {chapters.map(
              ({ id, heading, paragraphs, foldout, table, code, pages }, i) => (
                <section key={id} aria-labelledby={id} className="file-section">
                  <h2 data-section="" id={id}>
                    <b>{number(i)}</b>
                    {word(lang, heading)}
                  </h2>
                  {paragraphs.map((p, k) => (
                    <p key={k}>{word(lang, p)}</p>
                  ))}
                  {foldout && <Foldout diagram={foldout} lang={lang} id={id} />}
                  {table && (
                    <Reference table={table} lang={lang} heading={id} />
                  )}
                  {code && (
                    <pre>
                      <code>{code}</code>
                    </pre>
                  )}
                  {pages && resource && (
                    <nav
                      className="page-directory"
                      aria-label={zh ? '报告原文页码' : 'Report page numbers'}
                    >
                      {pages.map(([n, title]) => (
                        <a
                          key={n}
                          href={resource.href + '#page=' + n}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <b>P. {String(n).padStart(2, '0')}</b>
                          {word(lang, title)} <span aria-hidden="true">↗</span>
                        </a>
                      ))}
                    </nav>
                  )}
                </section>
              )
            )}
            <RelatedLinks
              lang={lang}
              refs={entry.related}
              title={local(lang, '相关档案与笔记', 'Related files and notes')}
            />
          </div>
        </div>
        <nav
          className="file-neighbors"
          aria-label={zh ? '相邻档案' : 'Adjacent files'}
        >
          {[prev, next].map((other, i) =>
            other ? (
              <AdjacentFileLink
                lang={lang}
                slug={slug}
                key={other.slug}
                target={other.slug}
              >
                <span>
                  {i
                    ? local(lang, '下一份 →', 'Next →')
                    : local(lang, '← 上一份', '← Previous')}
                </span>
                <strong>{word(lang, other.file.title)}</strong>
              </AdjacentFileLink>
            ) : (
              <div key={i} />
            )
          )}
        </nav>
      </article>
    </ArchiveShell>
  )
}
