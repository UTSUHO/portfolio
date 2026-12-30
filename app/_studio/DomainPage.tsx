'use client'

import Link from 'next/link'

import { useEffect } from 'react'
import { type Locale, type Domain, pathFor, word, domains } from '@/lib/locale'
import { professional, workById, workPath } from '@/lib/data/works'
import { collection } from '@/lib/data/collection'
import { callouts } from '@/lib/data/plates'
import {
  changeOptions,
  option,
  useOptions,
  rememberFocus,
  read,
  store
} from '../_shared/location'
import { Plate } from '../_art/Plate'
import Collection from './Collection'
import Games from './Games'
import './fields.css'

type Props = { lang: Locale }
const target = {
  className: 'field-heading',
  id: 'domain-heading',
  tabIndex: -1
}

const plateIDs = ['11', '14'] as const
const drawingNumbers = ['CAD  /  11', 'UI  /  14']

function Engineering({ lang }: Props) {
  const zh = lang === 'zh',
    params = useOptions()
  const id = option(params, 'item', plateIDs, '11')
  const active = workById(id)
  const pin = Number(option(params, 'pin', ['1', '2', '3'] as const, '1')) - 1
  const point = word(lang, callouts[id][pin])
  function choose(value: string) {
    store('pin-' + id, String(pin + 1))
    changeOptions({ item: value, pin: read('pin-' + value), focus: null })
  }
  return (
    <section className="layout" aria-labelledby="domain-heading">
      <article>
        <div className="title">
          <span className="code">01　/　ENGINEERING</span>
          <h1 {...target}>{word(lang, domains.engineering)}</h1>
          <div className="ruler" />
        </div>
        <div className="copy" aria-live="polite">
          <h2>{word(lang, active.title)}</h2>
          <p>{word(lang, active.intro)}</p>
          <Link
            prefetch={false}
            className="readOn"
            id="read-field"
            onClick={() => rememberFocus('read-field')}
            href={workPath(lang, active) + '?from=engineering&pin=' + (pin + 1)}
          >
            {zh ? '查看工程图纸' : 'Open drawings'}
          </Link>
        </div>
        <div
          className="picker"
          role="group"
          aria-label={zh ? '切换工程项目' : 'Select engineering project'}
        >
          {plateIDs.map(item => (
            <button
              key={item}
              type="button"
              aria-pressed={id === item}
              onClick={() => choose(item)}
            >
              <span className="code">{item}</span>
              <span>{word(lang, workById(item).title)}</span>
            </button>
          ))}
          <Link
            prefetch={false}
            className="more-drawings"
            href={pathFor(lang, '/library?scope=work&display=list')}
          >
            {zh
              ? `查看全部 ${professional.length} 项工作`
              : `All ${professional.length} professional projects`}
            <span>↗</span>
          </Link>
        </div>
      </article>
      <figure className="draft">
        <span className="code label" aria-live="polite">
          FIG. 0{pin + 1}　/　{point}
        </span>
        <Plate
          id={id}
          lang={lang}
          marker={pin}
          label={word(lang, active.title) + ' · ' + point}
        />
        <button
          className="partPick"
          type="button"
          onClick={() => changeOptions({ pin: String(((pin + 1) % 3) + 1) })}
        >
          <span className="pickGlyph" aria-hidden="true" />
          <span>{zh ? '切换标注' : 'Next callout'}</span>
        </button>
        <span className="code index">
          {drawingNumbers[plateIDs.indexOf(id)]}
        </span>
      </figure>
    </section>
  )
}

export default function DomainPage({
  field,
  lang
}: Props & { field: Exclude<Domain, 'papers'> }) {
  useEffect(() => {
    const url = new URL(location.href)
    const selected = collection.find(
      ([id]) => id === url.searchParams.get('item')
    )
    const anchor =
      history.state?.reiFocus ||
      (field === 'collection' && selected
        ? 'volume-' + selected[0]
        : url.searchParams.has('item')
        ? 'read-field'
        : 'domain-heading')
    const frame = requestAnimationFrame(() => {
      document.getElementById(anchor)?.focus()
    })
    return () => cancelAnimationFrame(frame)
  }, [field])
  if (field === 'games') return <Games lang={lang} />
  if (field === 'collection') return <Collection lang={lang} />
  return <Engineering lang={lang} />
}
