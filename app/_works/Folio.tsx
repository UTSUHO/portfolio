'use client'

import Link from 'next/link'
import { useEffect } from 'react'
import {
  type Locale,
  type Copy,
  type Scope,
  scopes,
  local,
  word
} from '@/lib/locale'
import {
  workPath,
  professional,
  personal,
  workById,
  type Work,
  features
} from '@/lib/data/works'
import { group, element, engrave } from '../_art/engraving'
import { Plate } from '../_art/Plate'
import { Floppy } from '../_art/Floppy'
import { IndexHeading, IndexRule } from '../_shared/IndexHeading'
import { Screen } from '../_shared/Chrome'
import {
  changeOptions,
  useOptions,
  option,
  rememberFocus
} from '../_shared/location'
import './folio.css'

const featuredText: Record<string, Copy> = {
  '11': [
    '我为工热所 CAD 特征识别项目开发了在线标注工具。工程师能在三维模型上选取面片、分组，再导出标注数据，用来验证识别算法。',
    'I built a tool for a CAD feature recognition project. Engineers can pick and group faces on a 3D model in the browser, then export the labels to test the algorithm.'
  ],
  pix: [
    '独立开发命令行工具，让 Pi 切换运行环境后还能继续原来的会话。',
    'I built a command-line tool to switch Pi between environments without losing the session.'
  ],
  'mead-of-poetry': [
    '把诗句设计成手牌，既能组成诗节，也能提供资源。',
    'I turned lines of verse into cards. Each one can complete a stanza and supply a resource.'
  ],
  madarazakura: [
    '协调团队翻译这款东方 Project 同人游戏的界面、对白和说明书。',
    'I coordinated the Chinese translation of the menus, dialogue and manual for this Touhou Project fan game.'
  ]
}
const descriptions: Record<string, Copy> = {
  '14': [
    '负责智能体工作台的前端架构与集成',
    'Designed and integrated the workbench frontend'
  ],
  '15': [
    '设计容器内网关架构',
    'Designed the in-container gateway architecture'
  ],
  '11': [
    '开发三维拾取、分组与导出',
    'Built face selection, grouping and export'
  ],
  '12': [
    '确定技术路线，指导识别实验',
    'Set the research direction and guided experiments'
  ],
  '13': [
    '负责前端架构，带教五名研究生',
    'Led frontend delivery and mentored five students'
  ],
  '10': [
    '缩短构建启动时间，对接统一认证',
    'Reduced startup time and integrated sign-on'
  ],
  '09': [
    '修复展示和渲染问题，接手维护',
    'Restored rendering and took over maintenance'
  ],
  '08': [
    '开发 GTK3 客户端，搭建交叉编译流程',
    'Built a GTK3 client and cross-build workflow'
  ],
  '06': [
    '开发配置与接口文档工具',
    'Built configuration and API documentation tools'
  ],
  pix: ['独立开发跨环境命令行工具', 'Built a CLI for multiple runtimes'],
  srpg: [
    '两人团队独立开发 Godot 战棋游戏',
    'Tactical RPG by a two-person team'
  ],
  'mead-of-poetry': [
    '桌游机制设计与试玩',
    'Designed and playtested a tabletop game'
  ],
  'touhou-m1-comedy-series': [
    '字幕翻译、时间轴与校对',
    'Translated, timed and checked subtitles'
  ],
  humankind: ['撰写游戏设计评论', 'Wrote an analysis of the game’s design'],
  '1984-dust-jacket-design': [
    '新媒体设计课个人作品',
    'Solo project for New Media Design'
  ],
  madarazakura: ['协调团队完成游戏汉化', 'Coordinated Chinese localization']
}

function TechnicalCover({ item, lang }: { item: Work; lang: Locale }) {
  const cad = ['11', '12', '13', '09', '06'].includes(item.id)
  const sketch = group()
  const set = (type, values) => element(type, values, sketch)
  const stripe = (d, fill) => set('path', { d, fill })
  const rule = (d, stroke, width = 1, more = {}) =>
    set('path', { d, stroke, strokeWidth: width, ...more })
  const night = '#121e30',
    cream = '#fff1cc',
    fire = '#f44d2d',
    aqua = '#92efe3'
  if (cad) {
    stripe('M0 0H320V452H0Z', night)
    for (let x = 0; x < 360; x += 23) rule('M' + x + ' 0V452', '#2c444f', 0.85)
    for (let y = 0; y < 480; y += 23) rule('M0 ' + y + 'H320', '#2c444f', 0.85)
    set('circle', {
      cx: 159,
      cy: 226,
      r: 146,
      fill: '#0c3541',
      stroke: aqua,
      strokeWidth: 1.3
    })
    for (let i = 0; i < 72; i++) {
      const a = (i * Math.PI) / 36,
        x = Number(Math.cos(a).toFixed(6)),
        y = Number(Math.sin(a).toFixed(6)),
        len = i % 3 === 0 ? 12 : 5
      rule(
        'M' +
          (159 + 151 * x) +
          ' ' +
          (226 + 151 * y) +
          'l' +
          len * x +
          ' ' +
          len * y,
        aqua,
        i % 3 === 0 ? 2.7 : 1.2
      )
    }
    rule('M159 17V435M0 226H320', aqua, 1.4, { strokeDasharray: '18 6 3 6' })
    rule(
      'M30 64H290M30 388H290M46 55V73M274 55V73M46 379V397M274 379V397',
      aqua
    )
    stripe('M146 28H172L159 43ZM146 422H172L159 407Z', fire)
  } else {
    stripe('M0 0H320V452H0Z', fire)
    stripe('M0 0H197L0 142Z', cream)
    stripe('M0 81L320 381V452H281L0 174Z', night)
    stripe('M0 205 241 452H225L0 219Z', night)
    for (let i = 0; i < 10; i++)
      rule('M' + (31 + 8 * i) + ' 0L320 ' + (279 - 8 * i), night, 2)
    set('circle', { cx: 183, cy: 187, r: 130, fill: cream })
    set('circle', { cx: 183, cy: 187, r: 117, stroke: night, strokeWidth: 2.7 })
    rule('M18 344L316 82M22 362L320 100', night, 3)
    stripe('M0 422 320 244V452H0Z', night)
    for (let i = 0; i < 6; i++)
      rule('M-5 ' + (335 + i * 10) + 'L325 ' + (163 + i * 10), cream, 1.65)
    for (let i = 0; i < 3; i++)
      stripe('M' + (237 + 20 * i) + ' 422l9 -16h12l-9 16Z', fire)
  }
  for (const [x, y] of [
    [23, 24],
    [297, 24],
    [23, 428],
    [297, 428]
  ]) {
    rule(
      'M' + (x - 8) + ' ' + y + 'h16M' + x + ' ' + (y - 8) + 'v16',
      cad ? aqua : y === 24 ? night : cream,
      1.85
    )
  }
  return (
    <svg
      viewBox="0 0 320 452"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      className={cad ? 'navy-print' : 'orange-print'}
    >
      {engrave(sketch)}
      <g
        transform={
          cad
            ? 'translate(-37 51) scale(.82)'
            : 'rotate(-10 160 230) translate(-61 57) scale(.92)'
        }
        color={cad ? aqua : night}
      >
        <Plate
          lang={lang}
          id={item.id}
          className="print-inset"
          label=""
          accent={cad ? '#ff8e56' : fire}
        />
      </g>
    </svg>
  )
}
function Cover({ item, lang }: { item: Work; lang: Locale }) {
  const mead = item.id === 'mead-of-poetry'
  return (
    <span className="folioArt" aria-hidden="true">
      {item.scope === 'work' ? (
        <TechnicalCover item={item} lang={lang} />
      ) : item.id === 'pix' ? (
        <Floppy />
      ) : mead ? (
        <>
          <img alt="" src="/studio/raven.webp" />
          <span className="folioGilt">
            <i />
            <i />
            <i />
            <i />
          </span>
        </>
      ) : (
        <>
          <img alt="" src="/studio/saigyou-ayakashi-moon.webp" />
          <img
            alt=""
            src="/studio/saigyou-ayakashi-sun.webp"
            className="alternateCraft"
          />
          <span className="folioSlip" lang="zh-CN">
            东方斑樱
          </span>
        </>
      )}
    </span>
  )
}
function Entry({
  item,
  lang,
  list,
  index
}: {
  item: Work
  lang: Locale
  list: boolean
  index: number
}) {
  const zh = lang === 'zh',
    cad = item.id === '11'
  const title = word(lang, item.title)
  const key = 'work-' + item.id
  const arrow = (
    <i className="folioJump" aria-hidden="true">
      ↗
    </i>
  )
  return (
    <Link
      prefetch={false}
      className="folioEntry"
      id={key}
      href={
        workPath(lang, item) +
        '?from=projects&view=' +
        (list ? 'list' : 'featured')
      }
      onClick={() => rememberFocus(key)}
    >
      {list ? (
        <>
          {item.scope === 'work' && <Cover item={item} lang={lang} />}
          <span className="folioYear">{item.year}</span>
          <span className="folioDiscipline">{word(lang, item.field)}</span>
          <strong className="folioListing">{title}</strong>
          <span className="folioContribution">
            {word(lang, descriptions[item.id])}
          </span>
          {arrow}
        </>
      ) : (
        <>
          <span className="folioMeta">
            <span className="folioNumber">0{index + 1}</span>
            <span className="folioDiscipline">{word(lang, item.field)}</span>
          </span>
          <Cover item={item} lang={lang} />
          <span className="folioLabel">
            <strong>
              {cad ? (
                <>
                  <span>{zh ? 'CAD 模型' : 'CAD Face'}</span>
                  {zh ? '' : ' '}
                  <span>{zh ? '面片标注工具' : 'Annotator'}</span>
                </>
              ) : (
                title
              )}
            </strong>
            {arrow}
          </span>
          <span className="folioCopy">{word(lang, featuredText[item.id])}</span>
          {cad && (
            <>
              <span className="folioSpecs">
                <span className="folioSpec">
                  <span>{zh ? '年份' : 'Year'}</span>
                  <b>{item.year}</b>
                </span>
                <span className="folioSpec">
                  <span>{zh ? '职责' : 'Role'}</span>
                  <b>
                    {zh
                      ? '独立开发前端与三维交互'
                      : 'Frontend and 3D interaction development'}
                  </b>
                </span>
                <span className="folioSpec">
                  <span>{zh ? '技术' : 'Tools'}</span>
                  <b>Vue 3 · TresJS · Three.js · Pinia</b>
                </span>
              </span>
              <span className="openSpec">
                {zh ? '查看技术档案' : 'Open technical file'}　→
              </span>
            </>
          )}
        </>
      )}
    </Link>
  )
}
export default function Folio({ lang }: { lang: Locale }) {
  const params = useOptions()
  const zh = lang === 'zh'
  const scope = option(
    params,
    'scope',
    ['work', 'personal'] as const,
    'personal'
  )
  const view = option(params, 'view', ['list', 'featured'] as const, 'featured')
  const list = view === 'list'
  const items = list
    ? scope === 'work'
      ? professional
      : personal
    : features[scope].map(workById)
  const active = params.get('item')
  useEffect(() => {
    if (!active) return
    const id = requestAnimationFrame(() =>
      document.getElementById('work-' + active)?.focus()
    )
    return () => cancelAnimationFrame(id)
  }, [active, view, scope])
  const select = (s: Scope) => changeOptions({ scope: s, item: null })
  return (
    <Screen lang={lang} part={3} path="/projects">
      <div className="leaf">
        <article className="folioIndex" data-view={view} data-shelf={scope}>
          <IndexHeading lang={lang} section="works" list={list} />
          <div className="folioDivider">
            <div
              className="folioShelves"
              role="group"
              aria-label={zh ? '按作品性质分册' : 'Type of work'}
            >
              {(['personal', 'work'] as const).map(s => (
                <button
                  type="button"
                  key={s}
                  data-shelf={s}
                  aria-pressed={scope === s}
                  onClick={() => select(s)}
                >
                  <i aria-hidden="true" />
                  {word(lang, scopes[s])}
                  <small aria-hidden="true">
                    {s === 'work' ? 'PROFESSIONAL' : 'NON-COMMERCIAL'}
                  </small>
                </button>
              ))}
            </div>
          </div>
          <IndexRule />
          <div
            className="folioWorks"
            aria-live="polite"
            aria-label={
              word(lang, scopes[scope]) + local(lang, '作品', ' works')
            }
          >
            {items.map((item, index) => (
              <Entry
                key={item.id}
                lang={lang}
                list={list}
                item={item}
                index={index}
              />
            ))}
          </div>
          <noscript>
            <nav className="text-index">
              {[...personal, ...professional].map(item => (
                <a key={item.id} href={workPath(lang, item)}>
                  {word(lang, item.title)}
                </a>
              ))}
            </nav>
          </noscript>
        </article>
      </div>
    </Screen>
  )
}
