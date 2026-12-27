'use client'

import Link from 'next/link'
import { type Locale, local, pathFor } from '@/lib/locale'
import { indexOptions, presentationLink } from '../_shared/recordLinks'
import { useOptions } from '../_shared/location'

export function ProjectLink({ lang, slug }: { lang: Locale; slug: string }) {
  const params = useOptions()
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
  const query = indexOptions(params)
  query.set('item', slug)
  return (
    <Link prefetch={false} href={pathFor(lang, '/library?' + query)}>
      <i className="folioFlag" data-mark="library" aria-hidden="true" />
      {local(lang, '资料库', 'Library')}
    </Link>
  )
}
