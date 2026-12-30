'use client'

import { useEffect, useRef, useState } from 'react'
import { type Locale, local, word, scopes, pathFor } from '@/lib/locale'
import { workById, workPath, type Work } from '@/lib/data/works'
import { callouts } from '@/lib/data/plates'
import type { Dossier } from '@/lib/data/projects'
import { changeOptions, option, read, useOptions } from '../_shared/location'
import { Plate } from '../_art/Plate'
import { adjacentQuery } from '../_shared/recordLinks'

const companion: Record<string, string> = {
  '14': '15',
  '15': '14',
  '11': '12',
  '12': '11',
  '13': '09',
  '09': '13',
  '06': '08',
  '08': '06'
}

function Drawing({
  id,
  lang,
  hints,
  initial
}: {
  id: string
  lang: Locale
  hints: Dossier['hints']
  initial: number
}) {
  const figure = useRef<HTMLElement>(null)
  const [pin, setPin] = useState(initial)
  const [motion, setMotion] = useState(false)
  const [visible, setVisible] = useState(false)
  const [paused, setPaused] = useState(false)
  const playing = motion && visible && !paused
  const toggleLabel = paused
    ? local(lang, '继续标注轮播', 'Resume callouts')
    : local(lang, '暂停标注轮播', 'Pause callouts')

  // Deep links and manual choices are shareable. Automatic steps stay local.
  useEffect(() => setPin(initial), [initial])
  useEffect(() => {
    const node = figure.current
    if (!node) return
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    let inView = false
    const sync = () => {
      setMotion(!media.matches && read('pause') !== '1')
      setVisible(inView && !document.hidden)
    }
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      sync()
    })
    observer.observe(node)
    media.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    return () => {
      observer.disconnect()
      media.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])

  return (
    <figure
      ref={figure}
      className="measurement"
      data-motion={motion || undefined}
      data-playing={playing || undefined}
    >
      <div className="archView">
        <span className="projectionNo">FIG. 0{pin + 1}</span>
        {motion && (
          <button
            className="projectionToggle"
            type="button"
            aria-label={toggleLabel}
            title={toggleLabel}
            onClick={() => setPaused(value => !value)}
          >
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
              <path
                fill="currentColor"
                d={paused ? 'M4 2 14 8 4 14Z' : 'M3 2H6V14H3ZM10 2H13V14H10Z'}
              />
            </svg>
          </button>
        )}
        <div className="modelPrint">
          <Plate
            lang={lang}
            id={id}
            marker={pin}
            label={word(lang, hints[pin])}
            className="technicalDrawing"
          />
        </div>
        <span className="projectionNote">
          {local(lang, '原理示意', 'SCHEMATIC')}
        </span>
      </div>
      <div
        className="points"
        role="group"
        aria-label={local(lang, '切换图纸标注', 'Drawing callouts')}
      >
        {callouts[id].map((point, i) => (
          <button
            key={i}
            type="button"
            data-drawing={i}
            aria-pressed={i === pin}
            onClick={() => {
              setPin(i)
              changeOptions({ pin: String(i + 1) })
            }}
          >
            {word(lang, point)}
            {motion && i === pin && (
              <i
                className="calloutProgress"
                aria-hidden="true"
                onAnimationEnd={() => setPin((i + 1) % hints.length)}
              />
            )}
          </button>
        ))}
      </div>
      <figcaption aria-live={playing ? 'off' : 'polite'}>
        {hints.map((hint, i) => (
          <span key={i} aria-hidden={pin !== i}>
            {word(lang, hint)}
          </span>
        ))}
      </figcaption>
    </figure>
  )
}

export default function Technical({
  lang,
  work,
  file
}: {
  lang: Locale
  work: Work
  file: Dossier
}) {
  const { id } = work,
    zh = lang === 'zh'
  const params = useOptions()
  const pin = Number(option(params, 'pin', ['1', '2', '3'] as const, '1')) - 1
  const link = companion[id] ? workById(companion[id]) : null
  const target = link
    ? workPath(lang, link) + adjacentQuery(params, id)
    : id === '10'
    ? pathFor(lang, '/ai-training-showcase' + adjacentQuery(params, id))
    : null
  const title = link
    ? word(lang, link.title)
    : local(lang, '训推平台演示', 'Platform demo')
  const group = id === '11' || id === '12' ? '3D GRAPHICS' : 'SYSTEMS'
  return (
    <section className="techLeaf">
      <header className="archiveBand">
        <div className="archiveName">
          <svg
            viewBox="0 0 42 36"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
          >
            <path d="M2 5 24 10V26L2 31ZM2 18H41" strokeDasharray="44 3 2 3" />
            <ellipse cx="33" cy="18" rx="7" ry="12" />
            <path d="M33 1V35M15 11V25" strokeWidth="1.15" />
          </svg>
          {zh ? '技术档案' : 'Technical file'}
        </div>
        <span className="drawingNo">
          NO. {id} / {group}
        </span>
        {target && (
          <a className="nextBook" href={target}>
            <span>{title}</span>
            <i aria-hidden="true">↗</i>
          </a>
        )}
      </header>
      <div className="measuredTitle">
        <h2>{word(lang, work.title)}</h2>
        <div className="techAuthor">
          {word(lang, scopes[work.scope])}　/　{work.year}
          <br />
          {word(lang, file.role)}
        </div>
      </div>
      <div className="techBody">
        <Drawing
          key={id}
          id={id}
          lang={lang}
          hints={file.hints}
          initial={pin}
        />
        <div className="techReport">
          {file.sections.map(([heading, body], i) => (
            <section key={i}>
              <h3>
                <b>0{i + 1}</b>
                <span>{word(lang, heading)}</span>
              </h3>
              <p>{word(lang, body)}</p>
            </section>
          ))}
        </div>
      </div>
      <footer className="techFoot">
        <div>
          <small>{zh ? '工具与框架' : 'Technology'}</small>
          <strong>{file.system}</strong>
        </div>
        <div>
          <small>{local(lang, '项目成果', 'Outcome')}</small>
          <strong>{word(lang, file.result)}</strong>
        </div>
      </footer>
    </section>
  )
}
