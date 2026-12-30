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
import { type Work, workById, workPath } from '@/lib/data/works'
import { gameIDs, gameDemoFor } from '@/lib/data/games'
import {
  collection,
  collectionIds,
  collectionTurns
} from '@/lib/data/collection'
import { fileLink, libraryLink } from '../_shared/recordLinks'
import './reading.css'

const fieldIds = {
  engineering: ['11', '14'],
  games: gameIDs,
  collection: collectionIds
}
const sources = [
  'engineering',
  'games',
  'collection',
  'projects',
  'library',
  'archive'
] as const
export function workBack(
  lang: Locale,
  item: Work,
  params: URLSearchParams,
  hasFile: boolean
): BackTarget {
  const from = option(params, 'from', sources, item.domain)
  if (from === 'archive' && hasFile) {
    return {
      label: local(lang, '返回档案', 'Archive'),
      href: fileLink(lang, item.id, params)
    }
  }
  if (
    from !== 'projects' &&
    from !== 'library' &&
    from !== 'archive' &&
    fieldIds[from].includes(item.id)
  ) {
    const list = new URLSearchParams({ item: item.id })
    const pin = option(params, 'pin', ['1', '2', '3'] as const, '1')
    if (from === 'engineering') list.set('pin', pin)
    if (from === 'games') {
      const demo = gameDemoFor(item.id)
      if (demo && params.get('demo') === demo) list.set('demo', demo)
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
  return {
    label: local(lang, '返回资料库', 'Library'),
    href: libraryLink(lang, item.id, params, item.scope)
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
  const turns = collectionTurns(item.id, from)
  const section =
    from === 'collection' && collectionIds.includes(item.id)
      ? 'collection'
      : from === 'games' && gameIDs.includes(item.id)
      ? 'games'
      : item.domain

  function turn(
    volume: (typeof collection)[number] | undefined,
    next: boolean
  ) {
    if (!volume) return <span aria-hidden="true" />
    const [id, , title] = volume
    return (
      <Link
        prefetch={false}
        href={workPath(lang, workById(id)) + '?from=collection'}
      >
        <small>
          {next
            ? local(lang, '下一件 →', 'Next →')
            : local(lang, '← 上一件', '← Previous')}
        </small>
        <strong>{word(lang, title)}</strong>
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
        {archive && from !== 'archive' && (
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
        {turns && (
          <nav
            className="collection-turns"
            aria-label={local(
              lang,
              '猫的收藏 · 相邻藏品',
              'Cat’s collection · Adjacent items'
            )}
          >
            {turn(turns.previous, false)}
            <span>
              <small>{local(lang, '猫的收藏', 'Collection')}</small>
              {String(turns.index + 1).padStart(2, '0')} /{' '}
              {String(collection.length).padStart(2, '0')}
            </span>
            {turn(turns.next, true)}
          </nav>
        )}
      </div>
    </Screen>
  )
}
