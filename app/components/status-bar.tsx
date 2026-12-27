import type { Locale } from '@/lib/locale'
import { local, pathFor } from '@/lib/locale'
import TabNav from './tab-nav'

export function TopStatusBar({ lang = 'zh' }: { lang?: Locale }) {
  return (
    <div className="archive-status">
      <span aria-hidden="true">
        SYSTEM.LOG <i />
      </span>
      <TabNav lang={lang} />
    </div>
  )
}

export function BottomStatusBar({ lang = 'zh' }: { lang?: Locale }) {
  return (
    <footer className="archive-end">
      <span>REI_UTSUHO　/　ARCHIVE</span>
      <a href={pathFor(lang, '/')}>
        {local(lang, '返回工作室', 'Return to studio')} ↗
      </a>
    </footer>
  )
}
