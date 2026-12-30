'use client'

import Link from 'next/link'
import { Fragment, useState, type KeyboardEvent } from 'react'
import { type Locale, local, word } from '@/lib/locale'
import { gameDemos, games, type GameShowcase } from '@/lib/data/games'
import { workById, workPath } from '@/lib/data/works'
import { changeOptions, useOptions, rememberFocus } from '../_shared/location'
import { Tactics } from '../_art/Tactics'
import './games.css'

type Props = { lang: Locale }

function TableArt({
  lang,
  game,
  turned,
  flip
}: Props & { game: GameShowcase; turned: boolean; flip: () => void }) {
  const tactics = game.preview.kind === 'tactics'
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
          <circle r="193" data-game-dial="" />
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
      {game.preview.kind === 'cover' ? (
        <div className="gameCover" aria-hidden="true">
          {game.preview.image ? (
            <img src={game.preview.image} alt="" />
          ) : (
            <strong>{word(lang, game.tab)}</strong>
          )}
        </div>
      ) : tactics ? (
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
      {game.preview.kind !== 'cover' && (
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
      )}
    </figure>
  )
}

function GameTabs({
  lang,
  index,
  select
}: Props & {
  index: number
  select: (id: string) => void
}) {
  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    const buttons = Array.from(event.currentTarget.querySelectorAll('button'))
    const position = buttons.indexOf(event.target as HTMLButtonElement)
    if (position < 0) return
    // Use the actual row width so arrow navigation follows the compact grid.
    const columns = buttons[0].offsetTop === buttons[1].offsetTop ? 2 : 1
    const keys: Record<string, number> = {
      ArrowLeft: position - 1,
      ArrowRight: position + 1,
      ArrowUp: position - columns,
      ArrowDown: position + columns,
      Home: 0,
      End: games.length - 1
    }
    if (!Object.hasOwn(keys, event.key)) return
    event.preventDefault()
    const next = keys[event.key]
    if (!buttons[next]) return
    if (next !== index) select(games[next].id)
    buttons[next].focus({ preventScroll: true })
  }

  return (
    <div
      className="gameTabs"
      data-count={games.length}
      role="group"
      aria-label={local(lang, '切换游戏', 'Select game')}
      onKeyDown={navigate}
    >
      {games.map((entry, i) => (
        <button
          key={entry.id}
          type="button"
          aria-pressed={index === i}
          onClick={() => {
            if (index !== i) select(entry.id)
          }}
        >
          <small aria-hidden="true">{String(i + 1).padStart(2, '0')}</small>
          <span>{word(lang, entry.tab)}</span>
        </button>
      ))}
    </div>
  )
}

export default function Games({ lang }: Props) {
  const params = useOptions()
  const game = games.find(entry => entry.id === params.get('item')) ?? games[0]
  const index = games.indexOf(game)
  const active = workById(game.id)
  const value = gameDemos[game.preview.kind]
  const turned = value !== null && params.get('demo') === value
  const [switched, setSwitched] = useState(false)

  function select(id: string) {
    setSwitched(true)
    changeOptions({ item: id, demo: null, focus: null })
  }

  return (
    <section
      data-active={game.preview.kind === 'tactics' ? 1 : 0}
      data-preview={game.preview.kind}
      data-solo={games.length === 1 || undefined}
      className="gameShelf portfolioPane"
      aria-labelledby="domain-heading"
    >
      <div
        className="felt"
        data-game-table=""
        data-switched={switched || undefined}
      >
        {games.length > 1 && (
          <div className="gameCounter" role="status" aria-atomic="true">
            <span className="sr-only">{word(lang, active.title)} </span>
            {String(index + 1).padStart(2, '0')} /{' '}
            {String(games.length).padStart(2, '0')}
          </div>
        )}
        <div className="tableEdge" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="gameCopy" key={game.id}>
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
            <span className="gameType">{word(lang, game.category)}</span>
          </div>
          <div className="gameName">
            <h1 className="field-heading" id="domain-heading" tabIndex={-1}>
              {word(lang, active.title)}
            </h1>
            <div lang="en">{word(lang, game.subtitle)}</div>
          </div>
          <div className="gameSynopsis">
            <p>{word(lang, game.synopsis)}</p>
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
              {game.action
                ? word(lang, game.action)
                : active.format === 'manual'
                ? local(lang, '翻开游戏手册', 'Open the manual')
                : local(lang, '查看作品', 'View project')}
            </Link>
          </div>
        </div>
        <TableArt
          key={'art-' + game.id}
          game={game}
          lang={lang}
          turned={turned}
          flip={() => changeOptions({ demo: turned ? null : value })}
        />
      </div>
      {games.length > 1 && (
        <GameTabs lang={lang} index={index} select={select} />
      )}
    </section>
  )
}
