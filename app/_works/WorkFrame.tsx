'use client'

import Link from 'next/link'
import type { ReactNode } from 'react'
import { useOptions, option } from '../_shared/location'
import { Screen, type BackTarget } from '../_shared/Chrome'
import {
  type Locale,
  domains,
  entrances,
  local,
  pathFor,
  word
} from '@/lib/locale'
import {
  type Work,
  features,
  workPath,
  professional,
  personal
} from '@/lib/data/works'
import { fileLink } from '../_shared/recordLinks'
import './reading.css'

const fieldIds = {
  engineering: ['11', '14', 'pix'],
  games: ['mead-of-poetry', 'srpg'],
  collection: [
    'madarazakura',
    'touhou-m1-comedy-series',
    '1984-dust-jacket-design',
    'pix'
  ]
}
const sources = [
  'engineering',
  'games',
  'collection',
  'projects',
  'library'
] as const
export function workBack(
  lang: Locale,
  item: Work,
  params: URLSearchParams,
  hasFile: boolean
): BackTarget {
  const from = option(params, 'from', sources, item.domain)
  const list = new URLSearchParams()
  list.set('item', item.id)
  if (from === 'library' && hasFile) {
    return {
      label: local(lang, '返回档案', 'Archive'),
      href: fileLink(lang, item.id, params)
    }
  }
  if (
    from !== 'projects' &&
    from !== 'library' &&
    fieldIds[from].includes(item.id)
  ) {
    const pin = option(params, 'pin', ['1', '2', '3'] as const, '1')
    if (from === 'engineering') list.set('pin', pin)
    if (from === 'games') {
      const demo = option(params, 'demo', ['card', 'ice', ''] as const, '')
      if (demo) list.set('demo', demo)
    }
    const label =
      lang === 'zh'
        ? word(lang, domains[from])
        : {
            engineering: 'Engineering',
            games: 'Games',
            collection: 'Collection'
          }[from]
    return { label, href: pathFor(lang, '/') + '?' + list + '#' + from }
  }
  list.set('scope', item.scope)
  list.set(
    'view',
    features[item.scope].some(id => id === item.id) &&
      params.get('view') !== 'list'
      ? 'featured'
      : 'list'
  )
  return {
    label: local(lang, '作品目录', 'Works'),
    href: pathFor(lang, '/projects?' + list)
  }
}

export function WorkFrame({
  lang,
  item,
  archive,
  children
}: {
  lang: Locale
  item: Work
  archive?: { number: string; title: string }
  children: ReactNode
}) {
  const params = useOptions()
  const from = option(params, 'from', sources, item.domain)
  const target = workBack(lang, item, params, !!archive)
  const group = item.scope === 'work' ? professional : personal
  const index = group.findIndex(w => w.id === item.id)
  const section =
    from === 'collection' && item.id === 'pix' ? 'collection' : item.domain
  function sibling(step: number) {
    const sibling = group[index + step]
    if (!sibling) return <span />
    const query =
      from === 'projects' || from === 'library'
        ? '?from=projects&view=list'
        : ''
    return (
      <Link prefetch={false} href={workPath(lang, sibling) + query}>
        <small>
          {step === -1
            ? local(lang, '← 上一件', '← Previous')
            : local(lang, '下一件 →', 'Next →')}
        </small>
        <strong>{word(lang, sibling.title)}</strong>
      </Link>
    )
  }
  return (
    <Screen
      lang={lang}
      path={workPath('zh', item)}
      section={section}
      part={entrances.indexOf(section)}
      back={target}
    >
      <div className="binding">
        <h1 className="sr-only">{word(lang, item.title)}</h1>
        <article className="caseSheet">{children}</article>
        {archive && (
          <Link
            prefetch={false}
            className="file-link"
            href={fileLink(lang, item.id, params)}
          >
            <span className="file-number">L{archive.number}</span>
            <strong>{archive.title}</strong>
            <span className="open-file">
              {local(lang, '查阅档案', 'Read file')} <i aria-hidden="true">↗</i>
            </span>
          </Link>
        )}
        <nav
          className="neighbors"
          aria-label={local(
            lang,
            '同一分组的相邻作品',
            'Adjacent works in this group'
          )}
        >
          {sibling(-1)}
          <Link
            prefetch={false}
            className="count"
            href={pathFor(
              lang,
              '/projects?scope=' + item.scope + '&view=list&item=' + item.id
            )}
            aria-label={local(lang, '完整目录', 'Full index')}
          >
            <span>
              {String(index + 1).padStart(2, '0')} /{' '}
              {String(group.length).padStart(2, '0')}
            </span>
          </Link>
          {sibling(1)}
        </nav>
      </div>
    </Screen>
  )
}
