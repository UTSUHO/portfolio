'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  type Locale,
  type Domain,
  entrances,
  domainPath,
  word,
  local
} from '@/lib/locale'
import { Footer } from '../_shared/Chrome'
import { read, store } from '../_shared/location'
import Scenery, { useScenery } from './Scenery'
import { pixelBox } from './grid'
import { nextPeriod, scheduledTheme } from './schedule'
import {
  localSeason,
  initialTheme,
  isWorkshop,
  names,
  objects,
  scenes,
  themes,
  type Theme
} from './scenes'
import './room.css'

const icons = {
  auto: (
    <g stroke="currentColor" fill="none" strokeWidth="1.8">
      <circle cx="10" cy="10" r="8" />
      <path d="M10 4.5V10L14 12.5" />
    </g>
  ),
  summit: (
    <path
      d="M1 17L7 5L10 10L13 3L19 17ZM4 11L7 12L9 10M11 8L14 10L16 9"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    />
  ),
  harbor: (
    <path
      d="M5 14L3 16V10L6 7Q7 3 10 1Q13 3 14 7L17 10V16L14 14H5ZM8 8A2 2 0 1 0 12 8A2 2 0 1 0 8 8M8 16H12L10 20Z"
      fillRule="evenodd"
    />
  ),
  city: (
    <path
      d="M1 18H19M3 17V8H7M8 17V4H13V17M10.5 4V1M14 11H17V17"
      stroke="currentColor"
      strokeWidth="1.8"
      fill="none"
    />
  ),
  earth: (
    <path
      d="M2 3H18V16H2ZM4 5V14H9V5ZM11 5V14H16V5ZM0 17H20V19H0Z"
      fillRule="evenodd"
    />
  ),
  habitat: (
    <>
      <circle cx="10" cy="10" r="5" />
      <ellipse
        cx="10"
        cy="10"
        rx="10"
        ry="3.6"
        transform="rotate(-32 10 10)"
        stroke="currentColor"
        strokeWidth="1.7"
        fill="none"
      />
    </>
  ),
  cyber: (
    <path
      d="M10 1V5M5 7H15V17H5ZM1 10H5M15 12H19M2 17H18M8 9V12M12 9V12M8 14H12"
      stroke="currentColor"
      strokeWidth="1.7"
      fill="none"
    />
  ),
  magic: (
    <path d="M12 2A9 9 0 1 0 18 14A9 9 0 0 1 12 2M15 1L16.4 4.6L20 6L16.4 7.4L15 11L13.6 7.4L10 6L13.6 4.6Z" />
  ),
  valhalla: (
    <path
      d="M2 11L13 2M18 11L7 2M4 10V17H16V10M8 17V12H12V17M1 17H19"
      stroke="currentColor"
      strokeWidth="1.8"
      fill="none"
    />
  )
}
const compact = {
  summit: ['雪山', 'Peak'],
  harbor: ['海港', 'Port'],
  earth: ['落日', 'Dusk'],
  city: ['霓虹', 'Neon'],
  habitat: ['星环', 'Orbit'],
  cyber: ['雨城', 'Rain'],
  magic: ['魔塔', 'Magic'],
  valhalla: ['长厅', 'Hall']
} as const

type Mode = Theme | 'auto'

type Props = {
  lang: Locale
  paused: boolean
  busy: boolean
  open: (domain: Domain) => void
  onRidge: (ridge?: Uint8Array) => void
}

export default function Room({ lang, paused, busy, open, onRidge }: Props) {
  const [mode, setMode] = useState<Mode>('auto')
  const [date, setDate] = useState<Date | null>(null)
  const [hidden, setHidden] = useState(false)
  const [active, setActive] = useState<Domain>()
  const viewport = useRef<HTMLDivElement>(null)
  const touch = useRef<{
    x: number
    y: number
    time: number
    cancel: boolean
  } | null>(null)
  const zh = lang === 'zh'

  useEffect(() => {
    const saved = read('theme')
    setMode(themes.find(id => id === saved) ?? 'auto')
    setHidden(read('hide-labels') === '1')
  }, [])

  const automatic = mode === 'auto'
  const requested = automatic
    ? date
      ? scheduledTheme(date)
      : initialTheme
    : mode
  useEffect(() => {
    let timer: number
    function refresh() {
      window.clearTimeout(timer)
      const now = new Date()
      setDate(now)
      // Pinned rooms keep their artwork, but workshop seasons still change.
      const next = automatic
        ? nextPeriod(now)
        : new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
      timer = window.setTimeout(refresh, next.getTime() - now.getTime())
    }
    refresh()
    window.addEventListener('pageshow', refresh)
    window.addEventListener('focus', refresh)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('pageshow', refresh)
      window.removeEventListener('focus', refresh)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [automatic])

  function select(id: Mode) {
    setMode(id)
    setDate(new Date())
    store('theme', id)
    setActive(undefined)
  }
  const season = localSeason(date)
  const { scene, failed } = useScenery(requested, !!date)
  const { theme } = scene
  const parts = scenes[theme]
  const [pan, setPan] = useState({ left: false, right: false })
  const lastCenter = useRef<Domain>('games')
  useLayoutEffect(() => {
    const node = viewport.current!
    function update() {
      const left = node.scrollLeft > 1
      const right = node.scrollLeft + node.clientWidth < node.scrollWidth - 1
      setPan(prev =>
        left === prev.left && right === prev.right ? prev : { left, right }
      )
      if (!left && !right) return
      const centerX = node.scrollLeft + node.clientWidth / 2
      let closest = Infinity
      for (const item of node.querySelectorAll<HTMLElement>('.entry')) {
        const distance = Math.abs(
          item.offsetLeft + item.offsetWidth / 2 - centerX
        )
        if (distance < closest) {
          closest = distance
          lastCenter.current = item.dataset.object as Domain
        }
      }
    }
    function center() {
      // Align the desk before the return transition measures its endpoint.
      const returning = document.documentElement.dataset.homeMotion
      const target =
        (returning && document.getElementById('desk-' + returning)) ||
        node.querySelector<HTMLElement>('.entry:focus') ||
        node.querySelector<HTMLElement>('#desk-' + lastCenter.current)
      if (target && node.scrollWidth > node.clientWidth)
        node.scrollLeft =
          target.offsetLeft + (target.offsetWidth - node.clientWidth) / 2
      update()
    }
    const observer = new ResizeObserver(center)
    observer.observe(node)
    node.addEventListener('scroll', update)
    center()
    return () => {
      observer.disconnect()
      node.removeEventListener('scroll', update)
    }
  }, [theme])
  function move(direction: number) {
    const node = viewport.current!
    const end = node.scrollWidth - node.clientWidth
    const step = Math.max(1, node.clientWidth * 0.8)
    // Keep the desk centre as a stop. Don't leave a sliver at either edge
    // that would need a second tap to reach the computer or the book.
    const center = end / 2
    const next = node.scrollLeft + direction * step
    const fromCenter = (center - node.scrollLeft) * direction
    const left =
      fromCenter > 48 && fromCenter < node.clientWidth * 1.2
        ? center
        : next < step * 0.45
        ? 0
        : next > end - step * 0.45
        ? end
        : next
    node.scrollTo({
      left,
      behavior: paused ? 'instant' : 'smooth'
    })
  }

  return (
    <div
      className="lobby"
      data-theme={theme}
      data-markers={!hidden}
      data-ready={!!scene.plates}
    >
      <h1 className="sr-only">
        {local(lang, 'Rei Utsuho 的像素工作室', 'Rei Utsuho’s pixel studio')}
      </h1>
      <div className="viewPort" ref={viewport}>
        <div
          className="room"
          role="group"
          aria-label={local(
            lang,
            '工作台上的四个入口',
            'Four objects on the desk'
          )}
        >
          <Scenery
            scene={scene}
            season={season}
            active={active}
            paused={paused}
            busy={busy}
            onRidge={onRidge}
          />
          {entrances.map((domain, i) => {
            const { slot, label } = objects[domain]
            const part = parts[slot]
            const rect = part.hit ?? part.rect
            return (
              <a
                key={domain}
                id={'desk-' + domain}
                className={'entry' + (active === domain ? ' lit' : '')}
                data-object={domain}
                href={domainPath(lang, domain)}
                aria-label={word(lang, label)}
                style={pixelBox(rect).style}
                onFocus={e => {
                  if (e.currentTarget.matches(':focus-visible'))
                    setActive(domain)
                  const node = viewport.current
                  const link = e.currentTarget
                  if (
                    node &&
                    (link.offsetLeft + link.offsetWidth <
                      node.scrollLeft + 40 ||
                      link.offsetLeft >
                        node.scrollLeft + node.clientWidth - 40 ||
                      e.currentTarget.matches(':focus-visible'))
                  )
                    node.scrollLeft =
                      link.offsetLeft +
                      (link.offsetWidth - node.clientWidth) / 2
                }}
                onBlur={() => setActive(undefined)}
                onPointerEnter={e => {
                  if (e.pointerType !== 'touch') setActive(domain)
                }}
                onPointerLeave={() => setActive(undefined)}
                onPointerDown={e => {
                  touch.current = null
                  if (e.pointerType !== 'touch') return
                  touch.current = {
                    time: Date.now(),
                    x: e.clientX,
                    y: e.clientY,
                    cancel: false
                  }
                  setActive(domain)
                }}
                onPointerMove={e => {
                  const t = touch.current
                  if (t && Math.hypot(t.x - e.clientX, t.y - e.clientY) > 12)
                    t.cancel = true
                }}
                onPointerCancel={() => {
                  touch.current = null
                  setActive(undefined)
                }}
                onPointerUp={e => {
                  if (e.pointerType === 'touch') setActive(undefined)
                }}
                onContextMenu={e => {
                  if (touch.current) e.preventDefault()
                }}
                onClick={e => {
                  if (
                    e.button ||
                    e.altKey ||
                    e.metaKey ||
                    e.ctrlKey ||
                    e.shiftKey
                  )
                    return
                  e.preventDefault()
                  const t = touch.current
                  touch.current = null
                  if (
                    busy ||
                    (e.detail && t && (t.cancel || Date.now() - t.time >= 440))
                  )
                    return
                  open(domain)
                }}
              >
                <span className="target" />
                {slot === 'cat' && !isWorkshop(theme) && part.animated && (
                  <span className="cat-nap" aria-hidden="true">
                    <i>Z</i>
                    <i>Z</i>
                    <i>Z</i>
                  </span>
                )}
                {slot === 'papers' && !isWorkshop(theme) && part.animated && (
                  <span className="page-light" />
                )}
                <span
                  className="tag"
                  style={
                    slot === 'cat'
                      ? undefined
                      : { top: ((856 - rect[1]) / rect[3]) * 100 + '%' }
                  }
                >
                  <b aria-hidden="true">0{i + 1}</b>
                  {word(lang, label)}
                </span>
              </a>
            )
          })}
        </div>
      </div>
      {pan.left && (
        <button
          type="button"
          className="pan prev"
          aria-label={zh ? '向左看' : 'Look left'}
          onClick={() => move(-1)}
        >
          ‹
        </button>
      )}
      {pan.right && (
        <button
          type="button"
          className="pan next"
          aria-label={zh ? '向右看' : 'Look right'}
          onClick={() => move(1)}
        >
          ›
        </button>
      )}
      {failed && (
        <div className="scene-error" role="status">
          {zh ? '场景载入失败' : 'Scene unavailable'}
        </div>
      )}
      <Footer lang={lang} path="/">
        <div
          className="locations"
          role="group"
          aria-label={zh ? '工作室地点' : 'Studio location'}
        >
          <button
            type="button"
            data-scene="auto"
            aria-pressed={automatic}
            title={
              zh ? '按当地时间自动切换主题' : 'Rotate scenes by local time'
            }
            onClick={() => select('auto')}
          >
            <svg viewBox="0 0 20 20" aria-hidden="true">
              {icons.auto}
            </svg>
            {zh ? '自动' : 'Auto'}
          </button>
          {themes.map(id => (
            <button
              type="button"
              key={id}
              data-scene={id}
              aria-label={word(lang, names[id])}
              title={word(lang, names[id])}
              aria-pressed={mode === id}
              aria-current={!!scene.plates && theme === id}
              aria-busy={requested === id && id !== theme && !failed}
              onClick={() => select(id)}
            >
              <svg viewBox="0 0 20 20" aria-hidden="true">
                {icons[id]}
              </svg>
              <span className="scene-full">{word(lang, names[id])}</span>
              <span className="scene-short">{word(lang, compact[id])}</span>
            </button>
          ))}
        </div>
        <div className="scene-options">
          <button
            type="button"
            aria-pressed={hidden}
            onClick={() => {
              setHidden(!hidden)
              store('hide-labels', hidden ? '0' : '1')
            }}
          >
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M0 0H6V2H2V6H0ZM10 0H16V6H14V2H10ZM0 10H2V14H6V16H0ZM14 10H16V16H10V14H14ZM6 6H10V10H6Z" />
            </svg>
            {hidden
              ? local(lang, '显示标记', 'Show labels')
              : local(lang, '隐藏标记', 'Hide labels')}
          </button>
        </div>
      </Footer>
    </div>
  )
}
