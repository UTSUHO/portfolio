'use client'

import Link from 'next/link'
import { useEffect, useRef, type CSSProperties } from 'react'
import { type Locale, domains, local, word } from '@/lib/locale'
import { collection, collectionIds, type Volume } from '@/lib/data/collection'
import { workById, workPath } from '@/lib/data/works'
import { Cat } from '../_art/Cat'
import { changeOptions, rememberFocus, useOptions } from '../_shared/location'
import { shelfPages } from './exhibitLayout'
import './collection.css'

const pages = shelfPages(collection.length)

function Sleeve({ cover }: { cover: Volume[3] }) {
  if (cover === 'dust')
    return <span className="sleeve dustSleeve" aria-hidden="true" />
  return (
    <span className="sleeve" aria-hidden="true">
      <img alt="" src={cover} />
    </span>
  )
}

export default function Collection({ lang }: { lang: Locale }) {
  const selected = useOptions().get('item')
  const index = selected ? collectionIds.indexOf(selected) : -1
  const page = Math.max(
    0,
    pages.findIndex(p => index < p.end)
  )
  const { start, end, split } = pages[page]
  const paged = pages.length > 1
  const cabinet = useRef<HTMLDivElement>(null)
  const lastPage = useRef(page)

  useEffect(() => {
    const direction = Math.sign(page - lastPage.current)
    lastPage.current = page
    const target = cabinet.current
    if (
      !direction ||
      !target ||
      target.closest('.quiet') ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return
    const animations = Array.from(target.querySelectorAll('a'), el =>
      el.animate(
        [
          { opacity: 0.25, transform: 'translateY(' + direction * 14 + 'px)' },
          { opacity: 1, transform: 'translateY(0)' }
        ],
        { duration: 220, easing: 'ease-out' }
      )
    )
    return () => animations.forEach(animation => animation.cancel())
  }, [page])

  function show(next: number) {
    const destination = pages[next]
    if (!destination || next === page) return
    const item = collection[destination.start][0]
    rememberFocus('volume-' + item)
    changeOptions({ item })
  }

  function volumes(first: number, limit: number) {
    return collection.slice(first, limit).map(([id, type, title, cover]) => (
      <Link
        prefetch={false}
        id={'volume-' + id}
        key={id}
        href={workPath(lang, workById(id)) + '?from=collection'}
        aria-current={selected === id ? 'true' : undefined}
        onClick={() => rememberFocus('volume-' + id)}
      >
        <span className={split === null ? 'typeTag' : 'sr-only'}>
          {word(lang, type)}
        </span>
        <Sleeve cover={cover} />
        <span className="spineTitle">{word(lang, title)}</span>
      </Link>
    ))
  }

  return (
    <section className="catCabinet" aria-labelledby="domain-heading">
      <header>
        <div>
          <span className="code">03　/　COLLECTION</span>
          <h1 className="field-heading" id="domain-heading" tabIndex={-1}>
            {word(lang, domains.collection)}
          </h1>
        </div>
        {paged && (
          <div
            className="shelfPages"
            role="group"
            aria-label={local(lang, '翻阅收藏架', 'Browse shelves')}
            onKeyDown={event => {
              if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return
              event.preventDefault()
              show(page + (event.key === 'ArrowDown' ? 1 : -1))
            }}
          >
            <button
              type="button"
              aria-label={local(lang, '上一页藏品', 'Previous shelf page')}
              aria-disabled={page === 0}
              onClick={() => show(page - 1)}
            >
              ↑
            </button>
            <span role="status" aria-atomic="true">
              {String(page + 1).padStart(2, '0')} /{' '}
              {String(pages.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              aria-label={local(lang, '下一页藏品', 'Next shelf page')}
              aria-disabled={page === pages.length - 1}
              onClick={() => show(page + 1)}
            >
              ↓
            </button>
          </div>
        )}
        <Cat />
      </header>
      <div
        ref={cabinet}
        className="volumes"
        data-layout={split === null ? 'single' : 'double'}
        data-odd={(end - start) % 2 === 1 ? '' : undefined}
        style={
          {
            '--shelf-count': end - start,
            '--mobile-rows': Math.ceil((end - start) / 2)
          } as CSSProperties
        }
      >
        {split === null ? (
          volumes(start, end)
        ) : (
          <>
            <div className="shelfRow">{volumes(start, split)}</div>
            <div className="shelfRow">{volumes(split, end)}</div>
          </>
        )}
      </div>
    </section>
  )
}
