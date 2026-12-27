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
  return (
    <html data-scroll-behavior="smooth" lang={lang === 'zh' ? 'zh-CN' : 'en'}>
      <body>{children}</body>
    </html>
  )
}
