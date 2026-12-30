'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import {
  local,
  pathFor,
  scopes,
  word,
  type Locale,
  type Scope
} from '@/lib/locale'
import {
  useOptions,
  option,
  changeOptions,
  rememberFocus
} from '../_shared/location'
import { category, tagName } from './tags'
import { ProjectTag } from './ProjectTag'
import { IndexHeading, IndexRule } from '../_shared/IndexHeading'
import { ArchiveShell } from './ArchiveShell'
import type { PlateName } from '@/lib/data/types/notes'
import { Cover } from './Cover'

export type Entry = {
  slug: string
  title: string
  number: string
  description: string
  date: string
  category: string
  type: string
  tags: string[]
  image?: string
  plate?: PlateName
  status?: string
  minutes?: number
  scope?: Scope
  archive?: string
}
type RecordKey = 'date' | 'category' | 'type' | 'status' | 'minutes'
const orderLabels = {
  date: ['日期', 'Date'],
  category: ['分类', 'Category'],
  type: ['类型', 'Type'],
  status: ['状态', 'Status'],
  minutes: ['阅读时间', 'Reading time']
} as const

function IndexEntry({
  entry,
  lang,
  query
}: {
  entry: Entry
  lang: Locale
  query: string
}) {
  const zh = lang === 'zh'
  const notes = !entry.scope
  const id = 'entry-' + entry.slug
  const presentation = (
    <Link
      prefetch={false}
      id={id}
      className="index-entry"
      href={
        notes
          ? '/notes/' + entry.slug + '?' + query
          : pathFor(lang, '/projects/' + entry.slug + '?' + query)
      }
      onClick={() => rememberFocus(id)}
    >
      <div className="entry-dateline">
        <span>{(notes ? 'N' : entry.archive ? 'L' : 'P') + entry.number}</span>
        <b>{category(lang, entry.category)}</b>
        <time dateTime={entry.date.replaceAll('.', '-')}>{entry.date}</time>
      </div>
      <Cover
        lang={lang}
        slug={entry.slug}
        image={entry.image}
        plate={entry.plate}
      />
      <h2 lang={notes ? 'zh-CN' : undefined}>
        {entry.title}
        <span aria-hidden="true">↗</span>
      </h2>
      <p lang={notes ? 'zh-CN' : undefined}>{entry.description}</p>
      <div className="annotations">
        {entry.status && <strong>{category(lang, entry.status)}</strong>}
        {entry.minutes && (
          <strong>
            {entry.minutes}
            {zh ? ' 分钟' : ' min'}
          </strong>
        )}
        {entry.tags.slice(0, 3).map(t =>
          notes ? (
            <span key={t}>{tagName(lang, t)}</span>
          ) : (
            <ProjectTag key={t} tag={t} lang={lang} />
          )
        )}
      </div>
    </Link>
  )
  if (notes) return presentation
  const fileId = 'archive-' + entry.slug
  return (
    <article className="catalog-item">
      {presentation}
      {entry.archive && (
        <Link
          id={fileId}
          className="catalog-file"
          prefetch={false}
          href={pathFor(
            lang,
            '/library/' + entry.slug + '?' + query + '&focus=archive'
          )}
          onClick={() => rememberFocus(fileId)}
          aria-label={(zh ? '查阅档案 · ' : 'Read file · ') + entry.archive}
        >
          <i className="folioFlag" data-mark="library" aria-hidden="true" />
          <span>{zh ? '档案' : 'File'}</span>
          <strong>{entry.archive.split('·').at(-1)?.trim()}</strong>
          <span aria-hidden="true">→</span>
        </Link>
      )}
    </article>
  )
}

export default function SearchIndex({
  lang,
  entries,
  notes = false
}: {
  lang: Locale
  entries: Entry[]
  notes?: boolean
}) {
  const zh = lang === 'zh',
    path = notes ? '/notes' : '/library'
  const params = useOptions()
  const selected = params.get('item')
  const scope = option(
    params,
    'scope',
    ['personal', 'work'] as const,
    entries.find(e => e.slug === selected)?.scope ?? 'personal'
  )
  const group = notes ? entries : entries.filter(e => e.scope === scope)
  const types = [...new Set(group.map(e => e.category))]
  const facets = [
    ...new Set(
      group.flatMap(e => (notes ? e.tags : e.status ? [e.status] : []))
    )
  ]
  const type = option(params, 'type', types, '')
  const facetKey = notes ? 'tag' : 'status'
  const facet = option(params, facetKey, facets, '')
  const keys: RecordKey[] = notes
    ? ['date', 'category', 'minutes']
    : facets.length
    ? ['date', 'category', 'type', 'status']
    : ['date', 'category']
  const sort = option(params, 'sort', keys, 'date')
  const asc = params.get('dir') === 'asc'
  const display = option(
    params,
    'display',
    ['list', 'grid'] as const,
    notes || params.get('view') === 'list' ? 'list' : 'grid'
  )
  const filtered = group.filter(
    e =>
      (!type || e.category === type) &&
      (!facet || (notes ? e.tags.includes(facet) : e.status === facet))
  )
  filtered.sort((a, b) => {
    const x = a[sort]!,
      y = b[sort]!
    const cmp = x < y ? -1 : x > y ? 1 : 0
    return asc ? cmp : -cmp
  })
  const size = !notes && display === 'list' ? Math.max(1, group.length) : 4
  const pages = Math.max(1, Math.ceil(filtered.length / size))
  // Deep links have no saved page. An item can also move after a new publication.
  const index = selected ? filtered.findIndex(e => e.slug === selected) : -1
  const page =
    index >= 0
      ? Math.floor(index / size) + 1
      : Math.max(
          1,
          Math.min(pages, Math.trunc(Number(params.get('page'))) || 1)
        )
  const visible = filtered.slice((page - 1) * size, page * size)
  const focusFile = !notes && params.get('focus') === 'archive'
  useEffect(() => {
    if (!selected) return
    const frame = requestAnimationFrame(() => {
      const file = focusFile
        ? document.getElementById('archive-' + selected)
        : null
      const link = file ?? document.getElementById('entry-' + selected)
      link?.focus()
    })
    return () => cancelAnimationFrame(frame)
  }, [selected, page, focusFile])
  function patch(key: string, value: string | null) {
    changeOptions({ page: null, item: null, focus: null, [key]: value })
  }
  const setPage = (n: number) => {
    patch('page', String(n))
    const results = document.getElementById('archive-results')
    results?.focus({ preventScroll: true })
    if (results && results.getBoundingClientRect().top < 0)
      results.scrollIntoView({ block: 'start', behavior: 'instant' })
  }
  const paramsOut = new URLSearchParams({
    from: notes ? 'notes' : 'library',
    sort,
    display,
    dir: asc ? 'asc' : 'desc',
    page: String(page)
  })
  if (!notes) paramsOut.set('scope', scope)
  if (notes && lang === 'en') paramsOut.set('indexLang', 'en')
  if (type) paramsOut.set('type', type)
  if (facet) paramsOut.set(facetKey, facet)
  const groupHeading = notes
    ? local(lang, '标签', 'Tags')
    : local(lang, '发布状态', 'Status')
  const labelCategory = (key: string) =>
    key ? category(lang, key) : local(lang, '全部', 'All')
  const clear = () =>
    changeOptions({
      type: null,
      [facetKey]: null,
      page: null,
      item: null,
      focus: null
    })
  function selectGroup(next: Scope) {
    if (scope === next) return
    changeOptions({
      scope: next,
      type: null,
      status: null,
      item: null,
      focus: null,
      page: null,
      sort: sort === 'category' ? sort : null
    })
  }
  return (
    <ArchiveShell lang={lang} path={path}>
      <div className="folioIndex archive-index">
        <IndexHeading
          lang={lang}
          section={notes ? 'notes' : 'library'}
          list={display === 'list'}
        />
        <div className="folioDivider">
          {notes ? (
            <div
              className="folioShelves categories"
              role="group"
              aria-label={zh ? '分类' : 'Category'}
            >
              {['', ...types].map(item => (
                <button
                  type="button"
                  key={item}
                  aria-pressed={type === item}
                  onClick={() => patch('type', item)}
                >
                  {labelCategory(item)}
                  <span>
                    {entries.filter(e => !item || e.category === item).length}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div
              className="folioShelves catalog-shelves"
              role="group"
              aria-label={zh ? '按作品性质分组' : 'Type of work'}
            >
              {(['personal', 'work'] as const).map(s => (
                <button
                  type="button"
                  key={s}
                  data-shelf={s}
                  aria-pressed={scope === s}
                  onClick={() => selectGroup(s)}
                >
                  <i aria-hidden="true" />
                  {word(lang, scopes[s])}
                  <span>
                    {String(entries.filter(e => e.scope === s).length).padStart(
                      2,
                      '0'
                    )}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
        <IndexRule />
        <section
          className="archive-results"
          id="archive-results"
          tabIndex={-1}
          aria-label={zh ? '筛选结果' : 'Results'}
        >
          <div className="sort-line">
            <span className="result-count" role="status">
              {filtered.length}{' '}
              {notes
                ? local(
                    lang,
                    '篇笔记',
                    filtered.length === 1 ? 'note' : 'notes'
                  )
                : local(
                    lang,
                    scope === 'work' ? '项工作' : '件创作',
                    filtered.length === 1 ? 'project' : 'projects'
                  )}
            </span>
            {(type || facet) && (
              <button
                type="button"
                className="clear"
                onClick={clear}
                aria-label={zh ? '清除筛选' : 'Clear filters'}
              >
                <span>{zh ? '清除筛选' : 'Clear filters'}</span> ×
              </button>
            )}
            {!notes && (
              <label className="facet">
                <span className="sr-only">{zh ? '分类' : 'Category'}</span>
                <select
                  value={type}
                  onChange={e => patch('type', e.target.value)}
                >
                  <option value="">{zh ? '全部分类' : 'All categories'}</option>
                  {types.map(key => (
                    <option key={key} value={key}>
                      {labelCategory(key)}
                    </option>
                  ))}
                </select>
              </label>
            )}
            {facets.length > 0 && (
              <label className={notes ? 'facet' : 'state-filter'}>
                <span className="sr-only">{groupHeading}</span>
                <select
                  value={facet}
                  onChange={e => patch(facetKey, e.target.value)}
                >
                  <option value="">
                    {notes
                      ? local(lang, '全部标签', 'All tags')
                      : local(lang, '全部状态', 'All statuses')}
                  </option>
                  {facets.map(t => (
                    <option value={t} key={t}>
                      {notes ? tagName(lang, t) : category(lang, t)}
                    </option>
                  ))}
                </select>
              </label>
            )}
            <label className="order-field">
              <span className="sr-only">{zh ? '排序' : 'Sort by'}</span>
              <select
                value={sort}
                onChange={e => patch('sort', e.target.value)}
              >
                {keys.map(key => (
                  <option value={key} key={key}>
                    {orderLabels[key][zh ? 0 : 1]}
                  </option>
                ))}
              </select>
            </label>
            <button
              className="direction"
              type="button"
              onClick={() => patch('dir', asc ? 'desc' : 'asc')}
              aria-label={
                asc
                  ? local(lang, '改为降序', 'Sort descending')
                  : local(lang, '改为升序', 'Sort ascending')
              }
            >
              {asc ? '↑' : '↓'}
            </button>
          </div>
          {visible.length ? (
            <div className="index-entries" data-mode={display}>
              {visible.map(entry => (
                <IndexEntry
                  key={entry.slug}
                  entry={entry}
                  lang={lang}
                  query={paramsOut.toString()}
                />
              ))}
            </div>
          ) : (
            <div className="no-entries" role="status">
              <p>
                {zh
                  ? '没有符合这些条件的条目。'
                  : 'No entries match these filters.'}
              </p>
              <button type="button" onClick={clear}>
                {zh ? '查看全部' : 'Show all'}
              </button>
            </div>
          )}
          {pages > 1 && (
            <nav className="archive-pages" aria-label={zh ? '分页' : 'Pages'}>
              <button
                type="button"
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
                aria-label={zh ? '上一页' : 'Previous page'}
              >
                ←
              </button>
              {Array.from({ length: pages }, (_, i) => (
                <button
                  key={i}
                  aria-current={page === i + 1 ? 'page' : undefined}
                  type="button"
                  onClick={() => setPage(i + 1)}
                >
                  {String(i + 1).padStart(2, '0')}
                </button>
              ))}
              <button
                type="button"
                disabled={page === pages}
                onClick={() => setPage(page + 1)}
                aria-label={zh ? '下一页' : 'Next page'}
              >
                →
              </button>
            </nav>
          )}
        </section>
        <noscript>
          <nav className="text-index">
            {entries.map(entry =>
              notes ? (
                <a key={entry.slug} lang="zh-CN" href={'/notes/' + entry.slug}>
                  {entry.title}
                </a>
              ) : (
                <span key={entry.slug}>
                  <a href={pathFor(lang, '/projects/' + entry.slug)}>
                    {entry.title}
                  </a>
                  {entry.archive && (
                    <a href={pathFor(lang, '/library/' + entry.slug)}>
                      {' '}
                      · {entry.archive}
                    </a>
                  )}
                </span>
              )
            )}
          </nav>
        </noscript>
      </div>
    </ArchiveShell>
  )
}
