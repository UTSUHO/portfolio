import type { ReactNode } from 'react'
import type { Locale } from '@/lib/locale'
import '../globals.css'
import './shell.css'
import './landing.css'

export default function Document({
  children,
  lang
}: {
  children: ReactNode
  lang: Locale
}) {
  // Extensions can add attributes to <html> before React hydrates the page.
  return (
    <html
      data-scroll-behavior="smooth"
      lang={lang === 'zh' ? 'zh-CN' : 'en'}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  )
}
