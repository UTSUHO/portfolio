'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { useRouter } from 'next/navigation'
import {
  type Locale,
  type Domain,
  local,
  pathFor,
  domainPath,
  entrances,
  domains,
  word
} from '@/lib/locale'
import { Header, Strip, StudioFrame, studioBack } from '../_shared/Chrome'
import {
  read,
  store,
  rememberFocus,
  previousIsStudio,
  returningObject
} from '../_shared/location'
import { returnToRoom } from '../_shared/returnToRoom'
import { playQuick } from './quick'
import Room from './Room'
import DomainPage from './DomainPage'

type Field = Exclude<Domain, 'papers'>
type Transition = { mode: 'boot' | 'brief'; object: Domain }
const fromHash = () =>
  entrances.find((d): d is Field => d !== 'papers' && location.hash === '#' + d)
const fieldNumber = (d: Domain) => (d === 'papers' ? 5 : entrances.indexOf(d))

let sequence: Promise<ArrayBuffer> | undefined
function loadFrames() {
  if (!sequence)
    sequence = fetch('/studio/boot.bin')
      .then(r => {
        if (!r.ok) throw new Error('Sequence unavailable')
        return r.arrayBuffer()
      })
      .catch(error => {
        sequence = undefined
        throw error
      })
  return sequence
}
function focusAfterPaint(id: string) {
  requestAnimationFrame(() =>
    document.getElementById(id)?.focus({ preventScroll: true })
  )
}

// A restored theme can replace the CRT during boot. On narrow screens the
// desk can also pan entirely past it. Land on a visible object in that case.
function bootTarget(bounds: DOMRect) {
  const screen = document.getElementById('rei-crt')?.getBoundingClientRect()
  const visible = (rect: DOMRect) => {
    const center = rect.left + rect.width / 2
    return center >= bounds.left && center <= bounds.right
  }
  const target =
    screen && visible(screen)
      ? screen
      : Array.from(
          document.querySelectorAll('#rei-studio .entry .target'),
          el => el.getBoundingClientRect()
        ).find(visible)
  return target
    ? {
        x: target.left - bounds.left,
        y: target.top - bounds.top,
        w: target.width,
        h: target.height
      }
    : { x: bounds.width / 2, y: bounds.height / 2, w: 1, h: 1 }
}

export default function Studio({ lang }: { lang: Locale }) {
  const router = useRouter()
  const [field, setField] = useState<Field>()
  const [motion, setMotion] = useState<Transition>()
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(false)
  const stop = paused || reduced
  const layer = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const ridge = useRef<Uint8Array | undefined>(undefined)
  const onRidge = useCallback((v?: Uint8Array) => {
    ridge.current = v
  }, [])
  const mounted = useRef(false)
  const zh = lang === 'zh'

  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const onPreference = () => setReduced(media.matches)
    onPreference()
    media.addEventListener('change', onPreference)
    const off = read('pause') === '1'
    setPaused(off)
    function sync() {
      const next = fromHash()
      const part = document
        .getElementById('domain-heading')
        ?.closest<HTMLElement>('.record')?.dataset.part
      const restore = () => {
        setField(next)
        setMotion(undefined)
        const object = !next && returningObject(lang)
        const id = object ? 'desk-' + object : history.state?.reiFocus
        if (id) focusAfterPaint(id)
      }
      if (!next && part && location.pathname === pathFor(lang, '/')) {
        // One traversal can dispatch both popstate and hashchange.
        if (!document.documentElement.dataset.homeMotion)
          returnToRoom(entrances[Number(part)], restore)
        return
      }
      restore()
    }
    if (!mounted.current) sync()
    const desk = new URLSearchParams(location.search).get('desk')
    if (!mounted.current) {
      mounted.current = true
      const fresh = !read('boot')
      store('boot', '1')
      if (!fromHash() && !off && !media.matches) {
        if (fresh && !location.hash && !desk)
          setMotion({ mode: 'boot', object: 'engineering' })
      }
      if (!history.state?.reiFocus && desk && entrances.some(d => d === desk))
        focusAfterPaint('desk-' + desk)
    }
    function reset(e: PageTransitionEvent) {
      if (e.persisted) sync()
    }
    window.addEventListener('popstate', sync)
    window.addEventListener('hashchange', sync)
    window.addEventListener('pageshow', reset)
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener('hashchange', sync)
      window.removeEventListener('pageshow', reset)
      media.removeEventListener('change', onPreference)
    }
  }, [lang])

  const visit = useCallback(
    (d: Domain) => {
      // Sibling tabs share a history entry. Only opening an object on the
      // desk creates a new one, even when the tab has its own Next route.
      const switching = !!fromHash()
      const href = domainPath(lang, d)
      if (!switching) rememberFocus('desk-' + d)
      if (d === 'papers') {
        if (switching) router.replace(href)
        else router.push(href)
        return
      }
      if (switching) history.replaceState(null, '', href)
      else history.pushState(null, '', href)
      window.dispatchEvent(new Event('rei:options'))
      setField(d)
      window.scrollTo(0, 0)
      focusAfterPaint('domain-heading')
    },
    [lang, router]
  )

  function open(d: Domain) {
    if (field || stop) {
      setMotion(undefined)
      if (field !== d) visit(d)
    } else {
      if (d === 'papers') router.prefetch(domainPath(lang, d))
      setMotion({ object: d, mode: 'brief' })
    }
  }
  const back = useCallback(() => {
    if (!field) return
    if (previousIsStudio(lang)) {
      // The existing popstate handler performs the closing animation.
      router.back()
      return
    }
    returnToRoom(field, () => {
      history.replaceState(null, '', pathFor(lang, '/'))
      window.dispatchEvent(new Event('rei:options'))
      setMotion(undefined)
      setField(undefined)
      window.scrollTo({ top: 0, behavior: 'instant' })
    })
  }, [field, lang, router])

  const finish = useCallback(
    (step: Transition, switched = false) => {
      setMotion(undefined)
      if (step.mode === 'brief' && !switched) visit(step.object)
    },
    [visit]
  )

  useEffect(() => {
    if (!motion || !layer.current) return
    const step = motion
    if (stop) {
      finish(step, !!fromHash())
      return
    }
    if (step.mode === 'brief') {
      let mounted = true,
        switched = false
      const source = document.getElementById(
        step.object === 'engineering' ? 'rei-crt' : 'desk-' + step.object
      )
      const teardown = playQuick(
        layer.current,
        source,
        entrances.indexOf(step.object),
        ridge.current,
        lang,
        () => {
          switched = true
          if (step.object === 'papers') visit(step.object)
          else flushSync(() => visit(step.object))
        },
        () => {
          if (mounted) finish(step, switched)
        }
      )
      return () => {
        mounted = false
        teardown()
      }
    }
    if (!canvas.current) return
    const screen = canvas.current
    let live = true,
      frame = 0,
      elapsed = 0,
      last = 0
    let dimensions: ResizeObserver | undefined
    const fallback = window.setTimeout(() => {
      if (live) finish(step)
    }, 1800)
    let player: ReturnType<typeof import('./projection').project> | undefined
    function tick(time: number) {
      if (!live || !player || document.hidden) return
      if (last) elapsed += Math.min(time - last, 110)
      last = time
      const p = Math.min(1, elapsed / player.duration)
      try {
        player.paint(p)
      } catch {
        finish(step)
        return
      }
      if (p === 1) finish(step)
      else frame = requestAnimationFrame(tick)
    }
    function resume() {
      cancelAnimationFrame(frame)
      last = 0
      if (!document.hidden && player) frame = requestAnimationFrame(tick)
    }
    document.addEventListener('visibilitychange', resume)
    Promise.all([import('./projection'), loadFrames()])
      .then(([module, data]) => {
        if (!live) return
        clearTimeout(fallback)
        const base = screen.getBoundingClientRect()
        if (!base.width || !base.height) {
          finish(step)
          return
        }
        player = module.project(screen, data, lang, bootTarget, ridge.current)
        // Changing orientation or revealing a differently sized panel must not
        // stretch the projected grid or restart the animation clock.
        dimensions = new ResizeObserver(() => {
          if (live && screen.clientWidth) player?.resize()
        })
        dimensions.observe(screen)
        resume()
      })
      .catch(() => {
        if (live) finish(step)
      })
    return () => {
      live = false
      dimensions?.disconnect()
      clearTimeout(fallback)
      cancelAnimationFrame(frame)
      document.removeEventListener('visibilitychange', resume)
    }
  }, [motion, lang, stop, visit, finish])

  useEffect(() => {
    const esc = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || e.defaultPrevented) return
      if (motion && !field) {
        setMotion(undefined)
        if (motion.mode !== 'boot') focusAfterPaint('desk-' + motion.object)
      } else back()
    }
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [motion, field, back])

  const pauseLabel = reduced
    ? local(lang, '静态模式', 'Still mode')
    : paused
    ? local(lang, '开启动效', 'Play motion')
    : local(lang, '暂停动效', 'Pause motion')
  const header = (
    <Header
      lang={lang}
      path="/"
      back={field ? studioBack(lang) : undefined}
      action={field ? back : undefined}
    >
      {motion ? (
        <div className="os-actions">
          <button type="button" onClick={() => finish(motion, !!field)}>
            {zh ? '跳过' : 'Skip'} ↗
          </button>
        </div>
      ) : (
        !field && (
          <button
            className="motion"
            type="button"
            title={pauseLabel}
            aria-label={pauseLabel}
            disabled={reduced}
            aria-pressed={stop}
            onClick={() => {
              setPaused(!paused)
              store('pause', paused ? '0' : '1')
            }}
          >
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path
                d={stop ? 'M4 2L14 8L4 14Z' : 'M3 2h4v12H3zM10 2h4v12h-4z'}
              />
            </svg>
          </button>
        )
      )}
    </Header>
  )

  return (
    <StudioFrame lang={lang} path="/" quiet={stop} panorama={!field}>
      <div className="os-motion">
        {field ? (
          <div className="record" data-part={fieldNumber(field)}>
            {header}
            <DomainPage key={field} field={field} lang={lang} />
            <Strip lang={lang} current={field} onSelect={open} />
          </div>
        ) : (
          <>
            {header}
            <Room
              lang={lang}
              paused={stop}
              open={open}
              onRidge={onRidge}
              busy={!!motion}
            />
            <noscript>
              <nav className="no-script">
                {entrances.map((d, i) => (
                  <a
                    key={d}
                    href={pathFor(
                      lang,
                      [
                        '/library?scope=work',
                        '/projects/mead-of-poetry',
                        '/library?scope=personal&display=list',
                        '/papers'
                      ][i]
                    )}
                  >
                    {word(lang, domains[d])}
                  </a>
                ))}
              </nav>
            </noscript>
          </>
        )}
        {motion && (
          <div
            ref={layer}
            className="os-overlay"
            data-mode={motion.mode}
            key={motion.object + motion.mode}
          >
            {motion.mode === 'boot' && (
              <canvas
                ref={canvas}
                className="transformLayer"
                aria-hidden="true"
              />
            )}
            <span role="status" className="sr-only">
              {motion.mode === 'boot'
                ? local(lang, '工作室开机', 'Starting studio')
                : word(lang, domains[motion.object])}
            </span>
          </div>
        )}
      </div>
    </StudioFrame>
  )
}
