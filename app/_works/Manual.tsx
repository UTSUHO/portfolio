'use client'

import { local, pathFor, word, type Locale } from '@/lib/locale'
import { manuals, iceNeedle } from '@/lib/data/manuals'
import { workById, workPath } from '@/lib/data/works'
import { changeOptions, useOptions } from '../_shared/location'
import { Tactics } from '../_art/Tactics'

export default function Manual({
  lang,
  tactics
}: {
  lang: Locale
  tactics: boolean
}) {
  const zh = lang === 'zh',
    params = useOptions()
  const item = workById(tactics ? 'srpg' : 'mead-of-poetry')
  const other = workById(tactics ? 'mead-of-poetry' : 'srpg')
  const manual = manuals[tactics ? 1 : 0]
  const page = params.get('leaf') === '2' ? 1 : 0
  const ranged = params.get('demo') === 'ice'
  const section = !page && tactics && ranged ? iceNeedle : manual.pages[page]
  return (
    <section className="guideLeaf" data-game={tactics ? 1 : 0} data-page={page}>
      <div className="guideSpread">
        <div className="frontispiece">
          <div className="guideRib">
            <span className="ruleTop">{zh ? '游戏手册' : 'Game manual'}</span>
            <i aria-hidden="true" />
            <span className="ruleYear">{manual.year}</span>
          </div>
          <div className="pressTitle">
            <h2>{word(lang, item.title)}</h2>
            <span lang="en">
              {tactics || zh ? manual.roman : 'A CARD GAME OF VERSE'}
            </span>
          </div>
          <figure className="ruleImage">
            <div className="blockPrint">
              {tactics ? (
                <Tactics ranged={ranged} lang={lang} />
              ) : (
                <img
                  src="/studio/raven.webp"
                  alt={
                    zh
                      ? '渡鸦展翅，越过太阳下的山谷'
                      : 'A raven above a sunlit valley'
                  }
                />
              )}
            </div>
            <figcaption>
              <span>
                {tactics
                  ? ranged
                    ? local(lang, '冰针术 · 射程 4 格', 'Ice Needle · 4 hexes')
                    : local(lang, '强击 · 射程 1 格', 'Power Strike · 1 hex')
                  : local(lang, '渡鸦 · 概念牌画', 'The raven · Card study')}
              </span>
              {tactics && (
                <button
                  type="button"
                  className="trySkill"
                  aria-pressed={ranged}
                  onClick={() => changeOptions({ demo: ranged ? null : 'ice' })}
                >
                  {ranged
                    ? local(lang, '切换为强击', 'Use Power Strike')
                    : local(lang, '切换为冰针术', 'Use Ice Needle')}
                </button>
              )}
            </figcaption>
          </figure>
          <div className="guideColophon">{word(lang, manual.kind)}</div>
        </div>
        <section className="rulePage">
          <div className="guideRib">
            <span className="ruleRole">{word(lang, manual.role)}</span>
            <a
              className="nextBook"
              href={workPath(lang, other) + '?from=games'}
            >
              <span>
                {zh ? '换一本 · ' : ''}
                {word(lang, other.title)}
              </span>
              <i aria-hidden="true">↗</i>
            </a>
          </div>
          <div
            className="rulesInk"
            aria-live="polite"
            aria-atomic="true"
            key={page}
          >
            <div className="manualOverline">
              <svg viewBox="0 0 94 24" aria-hidden="true">
                <path
                  d="M1 12H27L35 4 43 12 35 20 27 12M93 12H67L59 4 51 12 59 20 67 12"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  fill="none"
                />
                <path
                  d="M47 0 50 9 58 12 50 15 47 24 44 15 36 12 44 9Z"
                  fill="currentColor"
                />
              </svg>
              <span>{word(lang, section.topic)}</span>
            </div>
            <h3>{word(lang, section.title)}</h3>
            <div className="chapters">
              {section.rows.map(([label, copy], i) => (
                <section key={i}>
                  <i>{['I', 'II', 'III'][i]}</i>
                  <h4>{word(lang, label)}</h4>
                  <p>{word(lang, copy)}</p>
                </section>
              ))}
            </div>
            <a
              className="devlog-link"
              href={pathFor(
                lang,
                tactics
                  ? '/notes/srpg-devlog'
                  : '/notes/mead-of-poetry-prototype'
              )}
            >
              {tactics
                ? local(
                    lang,
                    '开发记录 · 学院到森林关隘',
                    'Devlog · From academy to forest pass'
                  )
                : local(
                    lang,
                    '设计记录 · 桌游原型',
                    'Design notes · Tabletop prototype'
                  )}{' '}
              ↗
            </a>
          </div>
          <div className="folioTurn">
            <span className="leafNumber">0{page + 1}　/　02</span>
            <button
              type="button"
              className="turnGuide"
              onClick={() => changeOptions({ leaf: page ? null : '2' })}
            >
              <span>
                {page
                  ? local(lang, '返回规则', 'Back to rules')
                  : local(lang, '翻到设计手记', 'Design notes')}
              </span>
              <svg aria-hidden="true" viewBox="0 0 48 18">
                <path
                  d="M2 9H45M33 1 45 9 33 17"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>
            </button>
          </div>
        </section>
      </div>
    </section>
  )
}
