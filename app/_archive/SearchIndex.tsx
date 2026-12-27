'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { local, pathFor, type Locale } from '@/lib/locale'
import {
  useOptions,
  option,
  changeOptions,
  rememberFocus
} from '../_shared/location'
import { category, tagName } from './tags'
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
}
type RecordKey = 'date' | 'category' | 'type' | 'status' | 'minutes'
const orderLabels = {
  date: ['日期', 'Date'],
  category: ['分类', 'Category'],
  type: ['类型', 'Type'],
  status: ['状态', 'Status'],
  minutes: ['阅读时间', 'Reading time']
} as const
const size = 4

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
  const types = [...new Set(entries.map(e => e.category))]
  const facets = [
    ...new Set(entries.flatMap(e => (notes ? e.tags : [e.status!])))
  ]
  const type = option(params, 'type', types, '')
  const facetKey = notes ? 'tag' : 'status'
  const facet = option(params, facetKey, facets, '')
  const keys: RecordKey[] = notes
    ? ['date', 'category', 'minutes']
    : ['date', 'category', 'type', 'status']
  const sort = option(params, 'sort', keys, 'date')
  const asc = params.get('dir') === 'asc'
  const display = option(
    params,
    'display',
    ['list', 'grid'] as const,
    notes ? 'list' : 'grid'
  )
  const filtered = entries.filter(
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
  const pages = Math.max(1, Math.ceil(filtered.length / size))
  // Deep links have no saved page. An item can also move after a new publication.
  const selected = params.get('item')
  const index = selected ? filtered.findIndex(e => e.slug === selected) : -1
  const page =
    index >= 0
      ? Math.floor(index / size) + 1
      : Math.max(
          1,
          Math.min(pages, Math.trunc(Number(params.get('page'))) || 1)
        )
  const visible = filtered.slice((page - 1) * size, page * size)
  useEffect(() => {
    if (!selected) return
    const frame = requestAnimationFrame(() =>
      document.getElementById('entry-' + selected)?.focus()
    )
    return () => cancelAnimationFrame(frame)
  }, [selected, page])
  function patch(key: string, value: string | null) {
    changeOptions({ page: null, item: null, [key]: value })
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
  if (type) paramsOut.set('type', type)
  if (facet) paramsOut.set(facetKey, facet)
  const groupHeading = notes
    ? local(lang, '标签', 'Tags')
    : local(lang, '发布状态', 'Status')
  const labelCategory = (key: string) =>
    key ? category(lang, key) : local(lang, '全部', 'All')
  const clear = () =>
    changeOptions({ type: null, [facetKey]: null, page: null, item: null })
  return (
    <ArchiveShell lang={lang} path={path}>
      <div className="folioIndex archive-index">
        <IndexHeading
          lang={lang}
          section={notes ? 'notes' : 'library'}
          list={display === 'list'}
        />
        <div className="folioDivider">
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
                    '份档案',
                    filtered.length === 1 ? 'file' : 'files'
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
            <label className="facet">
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
            <label>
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
                <Link
                  prefetch={false}
                  id={'entry-' + entry.slug}
                  key={entry.slug}
                  className="index-entry"
                  href={pathFor(
                    lang,
                    path + '/' + entry.slug + '?' + paramsOut
                  )}
                  onClick={() => rememberFocus('entry-' + entry.slug)}
                >
                  <div className="entry-dateline">
                    <span>{(notes ? 'N' : 'L') + entry.number}</span>
                    <b>{category(lang, entry.category)}</b>
                    <time dateTime={entry.date.replaceAll('.', '-')}>
                      {entry.date}
                    </time>
                  </div>
                  <Cover
                    lang={lang}
                    slug={entry.slug}
                    image={entry.image}
                    plate={entry.plate}
                  />
                  <h2>
                    {entry.title}
                    <span aria-hidden="true">↗</span>
                  </h2>
                  <p>{entry.description}</p>
                  <div className="annotations">
                    {entry.status && (
                      <strong>{category(lang, entry.status)}</strong>
                    )}
                    {entry.minutes && (
                      <strong>
                        {entry.minutes}
                        {zh ? ' 分钟' : ' min'}
                      </strong>
                    )}
                    {entry.tags.slice(0, 3).map(t => (
                      <span key={t}>{tagName(lang, t)}</span>
                    ))}
                  </div>
                </Link>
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
            {entries.map(entry => (
              <a key={entry.slug} href={pathFor(lang, path + '/' + entry.slug)}>
                {entry.title}
              </a>
            ))}
          </nav>
        </noscript>
      </div>
    </ArchiveShell>
  )
}
