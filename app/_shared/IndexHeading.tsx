'use client'

import { type Locale, local } from '@/lib/locale'
import { changeOptions } from './location'
import './index.css'

const headings = {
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
  list?: boolean
}) {
  const [title, english, code] = headings[section]
  const change = (display: 'grid' | 'list') =>
    changeOptions({ display, view: null })
  return (
    <header className="folioHead">
      <div>
        <span className="folioFlag" data-mark={section} aria-hidden="true" />
        <h1>{local(lang, title, english)}</h1>
        <span className="folioCode">{code}</span>
      </div>
      {list !== undefined && (
        <div role="group" aria-label={local(lang, '目录视图', 'Index view')}>
          <button
            type="button"
            data-layout="grid"
            aria-pressed={!list}
            onClick={() => change('grid')}
          >
            <svg viewBox="0 0 19 19" aria-hidden="true">
              <path d="M1 1H8V8H1ZM11 1H18V8H11ZM1 11H8V18H1ZM11 11H18V18H11Z" />
            </svg>
            {local(lang, '网格', 'Grid')}
          </button>
          <button
            type="button"
            data-layout="list"
            aria-pressed={list}
            onClick={() => change('list')}
          >
            <svg viewBox="0 0 19 19" aria-hidden="true">
              <path d="M1 2H4V5H1ZM7 2H18V5H7ZM1 8H4V11H1ZM7 8H18V11H7ZM1 14H4V17H1ZM7 14H18V17H7Z" />
            </svg>
            {local(lang, '列表', 'List')}
          </button>
        </div>
      )}
    </header>
  )
}

export function IndexRule() {
  return <div className="folioRule" aria-hidden="true" />
}
