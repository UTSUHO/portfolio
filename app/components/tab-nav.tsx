'use client'
import { usePathname } from 'next/navigation'
import { local, pathFor, word, type Locale } from '@/lib/locale'

const tabs = [
  ['/', ['工作室', 'Studio']],
  ['/projects', ['作品目录', 'Works']],
  ['/library', ['资料库', 'Library']],
  ['/notes', ['笔记', 'Notes']],
  ['/papers', ['论文工作', 'Research']]
] as const

export default function TabNav({ lang = 'zh' }: { lang?: Locale }) {
  const path = usePathname()?.replace(/^\/en(?=\/|$)/, '') || '/'
  return (
    <nav
      className="archive-nav"
      aria-label={local(lang, '站点导航', 'Site navigation')}
    >
      {tabs.map(([href, label]) => (
        <a
          key={href}
          href={pathFor(lang, href)}
          aria-current={
            path === href || path.startsWith(href + '/') ? 'page' : undefined
          }
        >
          {word(lang, label)}
        </a>
      ))}
    </nav>
  )
}
