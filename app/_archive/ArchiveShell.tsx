'use client'

import type { ReactNode } from 'react'
import { type Locale, local } from '@/lib/locale'
import { Screen } from '../_shared/Chrome'
import { useOptions } from '../_shared/location'
import {
  notesLink,
  libraryLink,
  presentationLink
} from '../_shared/recordLinks'
import './archive.css'

export function ArchiveShell({
  lang,
  path,
  children
}: {
  lang: Locale
  path: string
  children: ReactNode
}) {
  const params = useOptions()
  const [, collection, slug] = path.split('/')
  const notes = collection === 'notes'
  const target = !slug
    ? undefined
    : !notes && params.get('from') === 'work'
    ? {
        label: local(lang, '返回作品', 'Project'),
        href: presentationLink(lang, slug, params)
      }
    : {
        label: notes
          ? local(lang, '返回笔记', 'Notes')
          : local(lang, '返回资料库', 'Library'),
        href: notes
          ? notesLink(lang, slug, params)
          : libraryLink(lang, slug, params)
      }
  return (
    <Screen lang={lang} path={path} back={target} part={notes ? 6 : 7}>
      <div className="records" data-collection={notes ? 'notes' : 'library'}>
        {children}
      </div>
    </Screen>
  )
}
