import Link from 'next/link'
import { type Locale, local, pathFor, word } from '@/lib/locale'
import type { RelatedRef } from '@/lib/data/related'
import { resolveRelated } from '@/lib/data/related.server'
import { workPath } from '@/lib/data/works'

export default function RelatedLinks({
  refs,
  lang = 'zh',
  title,
  className = ''
}: {
  refs: RelatedRef[]
  lang?: Locale
  title?: string
  className?: string
}) {
  const items = resolveRelated(refs)
  if (!items.length) return null
  return (
    <nav
      className={'related-records ' + className}
      aria-label={local(lang, '延伸阅读', 'Related reading')}
    >
      <h2>
        {title || local(lang, '相关作品与笔记', 'Related works and notes')}
      </h2>
      {items.map(item => {
        if (item.type === 'note')
          return (
            <Link
              prefetch={false}
              key={'note-' + item.data.slug}
              lang="zh-CN"
              href={'/notes/' + item.data.slug}
            >
              {item.data.title[0]} ↗
            </Link>
          )
        if (item.type === 'library')
          return (
            <Link
              prefetch={false}
              key={'library-' + item.data.slug}
              href={pathFor(lang, '/library/' + item.data.slug)}
            >
              {word(lang, item.data.file.title)} ↗
            </Link>
          )
        const work = item.data
        return (
          <Link
            prefetch={false}
            key={'project-' + work.id}
            href={workPath(lang, work)}
          >
            {word(lang, work.title)} ↗
          </Link>
        )
      })}
    </nav>
  )
}
