'use client'

import { type Locale, local } from '@/lib/locale'
import { changeOptions } from './location'
import './index.css'

const headings = {
  works: ['作品目录', 'Works', 'WORKS INDEX'],
  library: ['资料库', 'Library', 'LIBRARY'],
  notes: ['笔记', 'Notes', 'FIELD NOTES']
} as const

export function IndexHeading({
  lang,
  section,
  list
}: {
  lang: Locale
  section: keyof typeof headings
  list: boolean
}) {
  const [title, english, code] = headings[section]
  const works = section === 'works'
  const layout = works ? 'featured' : 'grid'
  const change = (mode: string) =>
    changeOptions(works ? { view: mode, item: null } : { display: mode })
  return (
    <header className="folioHead">
      <div>
        <span className="folioFlag" data-mark={section} aria-hidden="true" />
        <h1>{local(lang, title, english)}</h1>
        <span className="folioCode">{code}</span>
      </div>
      <div role="group" aria-label={local(lang, '目录视图', 'Index view')}>
        <button
          type="button"
          data-folio={works ? layout : undefined}
          data-layout={works ? undefined : layout}
          aria-pressed={!list}
          onClick={() => change(layout)}
        >
          <svg viewBox="0 0 19 19" aria-hidden="true">
            <path d="M1 1H8V8H1ZM11 1H18V8H11ZM1 11H8V18H1ZM11 11H18V18H11Z" />
          </svg>
          {works
            ? local(lang, '代表作', 'Featured')
            : local(lang, '网格', 'Grid')}
        </button>
        <button
          type="button"
          data-folio={works ? 'list' : undefined}
          data-layout={works ? undefined : 'list'}
          aria-pressed={list}
          onClick={() => change('list')}
        >
          <svg viewBox="0 0 19 19" aria-hidden="true">
            <path d="M1 2H4V5H1ZM7 2H18V5H7ZM1 8H4V11H1ZM7 8H18V11H7ZM1 14H4V17H1ZM7 14H18V17H7Z" />
          </svg>
          {local(lang, works ? '作品列表' : '列表', 'List')}
        </button>
      </div>
    </header>
  )
}

export function IndexRule() {
  return <div className="folioRule" aria-hidden="true" />
}
