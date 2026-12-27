'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { type Locale, local } from '@/lib/locale'
import type { Heading } from './blocks'
import ReadingProgress from '@/app/components/sidebar-visual'
import { readingLine, readingPercent } from './progress'

export default function NoteReader({
  lang,
  headings,
  children
}: {
  lang: Locale
  headings: Heading[]
  children: ReactNode
}) {
  const grid = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState('')
  const [percent, setPercent] = useState(0)
  useEffect(() => {
    const container = grid.current
    const body = container?.querySelector<HTMLElement>('.note-body')
    if (!container || !body) return
    let timer = 0
    const mapped = Array.from(
      body.querySelectorAll<HTMLElement>('[data-section]')
    )
    let positions: number[] = []
    function measure() {
      const top = body!.getBoundingClientRect().top
      positions = mapped.map(node => node.getBoundingClientRect().top - top)
      update()
    }
    function reading() {
      timer = 0
      const { top, height } = body!.getBoundingClientRect()
      const line = readingLine(innerHeight) - top
      let section = positions.length - 1
      while (section >= 0 && positions[section] > line) section--
      setCurrent(mapped[section]?.id ?? '')
      setPercent(readingPercent(top, height, innerHeight))
    }
    function update() {
      if (!timer) timer = requestAnimationFrame(reading)
    }
    function restoreHeading() {
      let hash = location.hash.slice(1)
      try {
        hash = decodeURIComponent(hash)
      } catch {
        /* Unrecognized URI fragments leave the reader at the top. */
      }
      const old = headings.find(h => h.alias === hash)
      if (hash && old) {
        history.replaceState(history.state, '', '#' + old.id)
        window.dispatchEvent(new Event('rei:options'))
        document.getElementById(old.id)?.scrollIntoView({ behavior: 'instant' })
      }
      update()
    }
    measure()
    restoreHeading()
    const observer = new ResizeObserver(measure)
    observer.observe(container)
    observer.observe(body)
    window.addEventListener('pageshow', measure)
    window.addEventListener('hashchange', restoreHeading)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(timer)
      window.removeEventListener('pageshow', measure)
      window.removeEventListener('hashchange', restoreHeading)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', measure)
    }
  }, [headings])
  const title = local(lang, '本文目录', 'Contents')
  return (
    <div className="reader-grid" ref={grid}>
      <nav className="reader-toc" aria-label={title}>
        <span>{title}</span>
        {headings.map(h => (
          <a
            href={'#' + h.id}
            key={h.id}
            data-level={h.level}
            aria-current={current === h.id ? 'location' : undefined}
          >
            {h.text}
          </a>
        ))}
      </nav>
      <ReadingProgress lang={lang} percent={percent} />
      {children}
    </div>
  )
}
