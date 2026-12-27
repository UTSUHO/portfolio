'use client'

import Link from 'next/link'

import { Fragment, useEffect } from 'react'
import {
  type Locale,
  type Domain,
  type Copy,
  pathFor,
  scopes,
  local,
  word,
  domains
} from '@/lib/locale'
import { workById, workPath } from '@/lib/data/works'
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
import { Cat } from '../_art/Cat'
import { Microphone } from '../_art/Microphone'
import { Floppy } from '../_art/Floppy'
import { Tactics } from '../_art/Tactics'
import './fields.css'

type Props = { lang: Locale }
const target = {
  className: 'field-heading',
  id: 'domain-heading',
  tabIndex: -1
}
const collection = [
  [
    'madarazakura',
    ['游戏汉化', 'Game localization'],
    ['东方斑樱', 'Madarazakura'],
    'blossom'
  ],
  [
    'touhou-m1-comedy-series',
    ['字幕翻译', 'Subtitling'],
    ['Touhou M-1', 'Touhou M-1'],
    'stage'
  ],
  [
    '1984-dust-jacket-design',
    ['设计习作', 'Book design'],
    ['1984 书衣', '1984 Jacket'],
    'dust'
  ],
  ['pix', ['个人工具', 'Personal tools'], ['Pix', 'Pix'], 'pix']
] as const

function Collection({ lang }: Props) {
  const options = useOptions()
  return (
    <section className="catCabinet" aria-labelledby="domain-heading">
      <header>
        <div>
          <span className="code">03　/　COLLECTION</span>
          <h1 {...target}>{word(lang, domains.collection)}</h1>
        </div>
        <Cat />
      </header>
      <div className="volumes">
        {collection.map(([id, type, title, design]) => (
          <Link
            prefetch={false}
            id={'volume-' + id}
            key={id}
            href={workPath(lang, workById(id)) + '?from=collection'}
            aria-current={options.get('item') === id ? 'true' : undefined}
            onClick={() => rememberFocus('volume-' + id)}
          >
            <span className="typeTag">{word(lang, type)}</span>
            <span className={'sleeve ' + design + 'Sleeve'} aria-hidden="true">
              {design === 'blossom' ? (
                <>
                  <img alt="" src="/studio/saigyou-ayakashi-moon.webp" />
                  <span lang="zh-CN">东方斑樱</span>
                </>
              ) : design === 'stage' ? (
                <>
                  <Microphone />
                  <b>M-1</b>
                </>
              ) : design === 'pix' ? (
                <Floppy />
              ) : null}
            </span>
            <span className="spineTitle">{word(lang, title)}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}

const plateIDs = ['11', '14', 'pix'] as const
const drawingNumbers = ['CAD  /  11', 'UI  /  14', 'CLI  /  PIX']

function Engineering({ lang }: Props) {
  const zh = lang === 'zh',
    params = useOptions()
  const id = option(params, 'item', plateIDs, '11')
  const active = workById(id)
  const pin = Number(option(params, 'pin', ['1', '2', '3'] as const, '1')) - 1
  const point = word(lang, callouts[id][pin])
  function choose(value: string) {
    if (active.scope === 'work') store('last-plate', id)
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
        <div
          className="engineeringShelves"
          role="group"
          aria-label={zh ? '按项目性质切换工程档案' : 'Project type'}
        >
          {(['work', 'personal'] as const).map(s => (
            <button
              key={s}
              data-engineering={s}
              type="button"
              aria-pressed={active.scope === s}
              onClick={() => {
                if (active.scope !== s)
                  choose(
                    s === 'work'
                      ? read('last-plate') === '14'
                        ? '14'
                        : '11'
                      : 'pix'
                  )
              }}
            >
              {word(lang, scopes[s])}
            </button>
          ))}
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
          {active.scope === 'work' &&
            plateIDs.slice(0, 2).map(item => (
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
            href={pathFor(
              lang,
              '/projects?scope=' + active.scope + '&view=list'
            )}
          >
            {active.scope === 'work'
              ? zh
                ? '查看全部 9 项工作'
                : 'All 9 professional projects'
              : zh
              ? '查看全部 7 件创作'
              : 'All 7 personal works'}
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

const gameIDs = ['mead-of-poetry', 'srpg'] as const
const tabIcons = [
  <svg key="card" viewBox="0 0 30 30" aria-hidden="true">
    <path d="M7 7 2 9 8 26 12 24 M21 7 26 8 24 25 20 24M9 3H21V22H9Z M15 8 18 12 15 16 12 12Z" />
  </svg>,
  <svg key="pawn" viewBox="0 0 30 30" aria-hidden="true">
    <path d="M7 24 9 20H21L23 24ZM11 20 12 11 9 10V6H12V8H14V4H16V8H18V6H21V10L18 11 19 20M12 13H18" />
  </svg>
]
const synopsis: Copy[] = [
  [
    '你是寻找蜜酒的诗人。挑选诗句，编排韵律，触发修辞效果。先写完三节诗的人获胜。',
    'As a poet in search of mead, draft lines and arrange them to trigger poetic devices. Finish three stanzas first to win.'
  ],
  [
    '同一名守卫，骑士要向前走三格，元素使可以原地施法。切换技能，看看他们各自在哪一格出手。',
    'Facing the same guard, the knight must move three hexes. The elementalist can cast from here. Switch skills to compare their positions.'
  ]
]
function TableArt({
  lang,
  tactics,
  turned,
  flip
}: Props & { tactics: boolean; turned: boolean; flip: () => void }) {
  const zh = lang === 'zh'
  const label = tactics
    ? turned
      ? local(lang, '切换为强击', 'Use Power Strike')
      : local(lang, '切换为冰针术', 'Use Ice Needle')
    : turned
    ? local(lang, '翻回诗句卡', 'Turn face up')
    : local(lang, '翻牌看机制', 'Flip the card')
  return (
    <figure className="tableArt">
      <svg
        className="chartTable"
        viewBox="-235 -235 470 470"
        aria-hidden="true"
      >
        <g fill="none" stroke="currentColor">
          <circle r="193" />
          <circle r="198" strokeDasharray="1 5" />
          <circle r="214" />
          <circle r="216.5" />
          <path
            d="M-229 0H229M0-229V229M-155-155 155 155M155-155-155 155"
            strokeDasharray="7 6"
          />
          <g className="tableTicks">
            {Array.from({ length: 72 }, (_, i) => (
              <Fragment key={i}>
                <path
                  d={'M0 211V' + (i % 6 ? 201 : 185)}
                  transform={'rotate(' + i * 5 + ')'}
                  strokeWidth={i % 6 ? 1 : 1.6}
                />
                {i % 6 === 0 && (
                  <path
                    d="M0 178 3 183 0 188-3 183Z"
                    transform={'rotate(' + i * 5 + ')'}
                    fill="currentColor"
                  />
                )}
              </Fragment>
            ))}
          </g>
        </g>
      </svg>
      {tactics ? (
        <button
          className="tactics"
          type="button"
          aria-label={label}
          aria-pressed={turned}
          onClick={flip}
        >
          <Tactics lang={lang} ranged={turned} />
        </button>
      ) : (
        <div className="deck">
          <svg className="engraveDef" viewBox="0 0 100 150" aria-hidden="true">
            <defs>
              <pattern
                id="rei-diamonds"
                width="6"
                height="10"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M3 0 6 5 3 10 0 5Z M3 3V7M2 5H4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth=".35"
                  opacity=".65"
                />
              </pattern>
              <g id="rei-foil" stroke="currentColor" fill="none">
                <rect
                  x="3.5"
                  y="3.5"
                  width="93"
                  height="143"
                  rx="2.25"
                  strokeWidth=".85"
                />
                <path
                  d="M11 6H89Q89 11 94 11V139Q89 139 89 144H11Q11 139 6 139V11Q11 11 11 6Z"
                  strokeWidth=".5"
                  fill="url(#rei-diamonds)"
                />
                <path
                  d="M50 9 91 75 50 141 9 75Z M50 14 11 75 50 136 89 75Z"
                  fill="#1b3440"
                  strokeWidth=".85"
                />
                <path
                  d="M50 22 71 75 50 128 29 75Z M14 75 50 51 86 75 50 99Z"
                  strokeWidth=".45"
                />
                <circle cx="50" cy="75" r="26" strokeWidth=".7" />
                <circle cx="50" cy="75" r="24" strokeDasharray="1 2" />
                <path
                  d="M50 34 54 65 68 57 60 71 77 75 60 79 68 93 54 85 50 116 46 85 32 93 40 79 23 75 40 71 32 57 46 65Z"
                  fill="currentColor"
                />
                <path
                  d="M50 63 56 75 50 87 44 75Z"
                  strokeWidth=".6"
                  fill="#1b3440"
                />
                <g fill="currentColor">
                  <path d="M16 9 21 17H11Z M84 9 89 17H79Z M16 141 21 133H11Z M84 141 89 133H79Z" />
                </g>
              </g>
            </defs>
          </svg>
          <div className="hand" aria-hidden="true">
            <svg className="deckBack port" viewBox="0 0 100 150">
              <use href="#rei-foil" />
            </svg>
            <svg className="deckBack starboard" viewBox="0 0 100 150">
              <use href="#rei-foil" />
            </svg>
          </div>
          <button
            className="verseCard"
            type="button"
            aria-label={label}
            aria-pressed={turned}
            onClick={flip}
          >
            <span className="flipPaper">
              <span className="inkFace" aria-hidden={turned}>
                <span className="cardImage">
                  <img
                    className="ravenPrint"
                    alt={
                      zh
                        ? '黑色渡鸦飞过太阳和山谷，概念版画'
                        : 'Woodcut of a raven flying over a sunlit valley'
                    }
                    src="/studio/raven.webp"
                  />
                </span>
                <span className="lineTitle" lang="en">
                  The raven’s wing
                </span>
                <span className="cardResource">
                  <b>✦</b> {zh ? '记忆' : 'Memory'} +1 <b>✦</b>
                </span>
              </span>
              <span className="reverseFace" aria-hidden={!turned}>
                <b>
                  {zh ? '一张牌' : 'One card'}
                  <br />
                  {zh ? '两种用途' : 'Two uses'}
                </b>
                <i>✦</i>
                <span>
                  {zh ? '读成诗句，写入诗节。' : 'Add a line to your stanza.'}
                  <br />
                  {zh ? '作为资源，记忆加一。' : 'Gain one Memory.'}
                </span>
                <small>{zh ? '机制示例' : 'Sample card'}</small>
              </span>
            </span>
          </button>
        </div>
      )}
      <figcaption>
        <button className="revealRule" type="button" onClick={flip}>
          <svg viewBox="0 0 20 18" aria-hidden="true">
            <path
              d="M18 8A8 8 0 0 0 3 5L2 7M2 2V7H7M2 10A8 8 0 0 0 17 13L18 11M18 16V11H13"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
            />
          </svg>
          <span>{label}</span>
        </button>
      </figcaption>
    </figure>
  )
}
function Games({ lang }: Props) {
  const zh = lang === 'zh',
    params = useOptions()
  const id = option(params, 'item', gameIDs, 'mead-of-poetry')
  const active = workById(id),
    tactics = id === 'srpg',
    index = Number(tactics)
  const turned = params.get('demo') === (tactics ? 'ice' : 'card')
  const value = tactics ? 'ice' : 'card'
  return (
    <section
      data-active={index}
      className="gameShelf portfolioPane"
      aria-labelledby="domain-heading"
    >
      <div className="felt">
        <div className="tableEdge" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="gameCopy">
          <div className="crest">
            <svg viewBox="0 0 56 36" aria-hidden="true">
              <path
                d="M2 18H14L28 4 42 18H54M12 18 28 33 44 18M21 18 28 11 35 18 28 25Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path
                d="M28 0 31 15 47 18 31 21 28 36 25 21 9 18 25 15Z"
                fill="currentColor"
              />
            </svg>
            <span className="gameType">
              {tactics
                ? local(lang, '两人团队独立开发', 'Two-person indie team')
                : local(lang, '策略桌游 · 2–4 人', 'Strategy · 2–4 players')}
            </span>
          </div>
          <div className="gameName">
            <h1 {...target}>{word(lang, active.title)}</h1>
            <div lang="en">
              {tactics
                ? 'GODOT / TACTICS'
                : zh
                ? 'MEAD OF POETRY'
                : 'TABLETOP / 2023'}
            </div>
          </div>
          <div className="gameSynopsis">
            <p>{word(lang, synopsis[index])}</p>
            <Link
              prefetch={false}
              className="readOn"
              id="read-field"
              onClick={() => rememberFocus('read-field')}
              href={
                workPath(lang, active) +
                '?from=games' +
                (turned ? '&demo=' + value : '')
              }
            >
              {zh ? '翻开游戏手册' : 'Open the manual'}
            </Link>
          </div>
        </div>
        <TableArt
          tactics={tactics}
          lang={lang}
          turned={turned}
          flip={() => changeOptions({ demo: turned ? null : value })}
        />
      </div>
      <div
        className="gameTabs"
        role="group"
        aria-label={zh ? '切换游戏' : 'Select game'}
      >
        {gameIDs.map((target, i) => (
          <button
            key={target}
            type="button"
            aria-pressed={id === target}
            onClick={() =>
              changeOptions({ item: target, demo: null, focus: null })
            }
          >
            {tabIcons[i]}
            <span>{word(lang, workById(target).title)}</span>
            <small>{workById(target).year}</small>
          </button>
        ))}
      </div>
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
