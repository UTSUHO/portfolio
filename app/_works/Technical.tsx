'use client'

import { type Locale, local, word, scopes, pathFor } from '@/lib/locale'
import { workById, workPath, type Work } from '@/lib/data/works'
import { callouts } from '@/lib/data/plates'
import type { Dossier } from '@/lib/data/projects'
import { changeOptions, option, useOptions } from '../_shared/location'
import { Plate } from '../_art/Plate'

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
    ? workPath(lang, link)
    : id === '10'
    ? pathFor(lang, '/ai-training-showcase')
    : null
  const title = link
    ? word(lang, link.title)
    : local(lang, '训推平台演示', 'Platform demo')
  const group =
    work.scope === 'personal'
      ? 'TOOLS'
      : id === '11' || id === '12'
      ? '3D GRAPHICS'
      : 'SYSTEMS'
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
          {id === 'pix' ? 'PIX' : 'NO. ' + id} / {group}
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
        <figure className="measurement">
          <div className="archView">
            <span className="projectionNo">FIG. 0{pin + 1}</span>
            <div className="modelPrint">
              <Plate
                lang={lang}
                id={id}
                marker={pin}
                label={word(lang, file.hints[pin])}
                className="technicalDrawing"
              />
            </div>
            <span className="projectionNote">
              {zh ? '原理示意' : 'SCHEMATIC'}
            </span>
          </div>
          <div
            className="points"
            role="group"
            aria-label={zh ? '切换图纸标注' : 'Drawing callouts'}
          >
            {callouts[id].map((point, i) => (
              <button
                key={i}
                type="button"
                data-drawing={i}
                aria-pressed={i === pin}
                onClick={() => changeOptions({ pin: String(i + 1) })}
              >
                {word(lang, point)}
              </button>
            ))}
          </div>
          <figcaption aria-live="polite">
            {word(lang, file.hints[pin])}
          </figcaption>
        </figure>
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
          <small>
            {work.scope === 'personal'
              ? local(lang, '设计目标', 'Design goal')
              : local(lang, '项目成果', 'Outcome')}
          </small>
          <strong>{word(lang, file.result)}</strong>
        </div>
      </footer>
      {id === 'pix' && (
        <a
          className="support-link"
          href="https://github.com/UTSUHO/pix"
          target="_blank"
          rel="noopener noreferrer"
        >
          {zh ? '在 GitHub 查看 Pix' : 'View Pix on GitHub'} ↗
        </a>
      )}
      {id === '11' && (
        <a
          className="support-link"
          href={pathFor(lang, '/notes/building-with-webgl')}
        >
          {zh
            ? '延伸阅读 · WebGL 开发笔记'
            : 'Related note · Building with WebGL'}{' '}
          ↗
        </a>
      )}
    </section>
  )
}
