'use client'

import Link from 'next/link'
import type { ReactNode } from 'react'
import { type Locale, local, pathFor } from '@/lib/locale'
import {
  adjacentQuery,
  libraryLink,
  presentationLink
} from '../_shared/recordLinks'
import { useOptions } from '../_shared/location'

export function ProjectLink({ lang, slug }: { lang: Locale; slug: string }) {
  const params = useOptions()
  if (params.get('from') === 'work') return null
  return (
    <Link
      prefetch={false}
      className="show-project"
      href={presentationLink(lang, slug, params)}
    >
      {local(lang, '工作室展示', 'Studio project')}{' '}
      <span aria-hidden="true">↗</span>
    </Link>
  )
}

export function LibraryLink({ lang, slug }: { lang: Locale; slug: string }) {
  const params = useOptions()
  const label = (
    <>
      <i className="folioFlag" data-mark="library" aria-hidden="true" />
      {local(lang, '资料库', 'Library')}
    </>
  )
  if (params.get('from') !== 'work')
    return <strong className="library-name">{label}</strong>
  return (
    <Link
      className="library-name"
      prefetch={false}
      href={libraryLink(lang, slug, params)}
    >
      {label}
    </Link>
  )
}

export function AdjacentFileLink({
  lang,
  slug,
  target,
  children
}: {
  lang: Locale
  slug: string
  target: string
  children: ReactNode
}) {
  const params = useOptions()
  const suffix = adjacentQuery(params, slug)
  return (
    <Link prefetch={false} href={pathFor(lang, '/library/' + target + suffix)}>
      {children}
    </Link>
  )
}
