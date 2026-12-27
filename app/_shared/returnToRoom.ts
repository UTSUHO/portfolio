'use client'

// The old document is captured by the browser. Keep it visible until the
// chosen scenery, including a remembered night view, can be composited.
import type { Domain } from '@/lib/locale'
import { read, store } from './location'

const accents = {
  engineering: '#85eee0',
  games: '#ffcf77',
  collection: '#ffa686',
  papers: '#a8dcff'
} as const
const root = () => document.documentElement
let pending: ViewTransition | undefined
let onReady: (() => void) | undefined

export function roomReady() {
  onReady?.()
}

function revealEntry(object?: Domain) {
  if (!object) return
  const entry = document.getElementById('desk-' + object)
  if (!entry) return
  entry.focus({ preventScroll: true })
  if (
    !entry.animate ||
    matchMedia('(prefers-reduced-motion: reduce)').matches ||
    read('pause') === '1'
  )
    return
  const brackets = entry.querySelector('.target')
  brackets?.animate(
    [
      { opacity: 0, transform: 'scale(.82)' },
      { opacity: 1, transform: 'scale(1)', offset: 0.24 },
      { opacity: 0.8, transform: 'scale(1.02)', offset: 0.48 },
      { opacity: 0, transform: 'scale(1.13)' }
    ],
    { duration: 380, easing: 'ease-out' }
  )
}

function destination(object: Domain | undefined, box: DOMRect) {
  const crt =
    object === 'engineering' ? document.getElementById('rei-crt') : undefined
  const hit = object ? document.getElementById('desk-' + object) : null
  // Use the same brackets as hover/touch, excluding the floating labels.
  const bounds = hit?.querySelector<HTMLElement>('.target')
  const target = (
    crt?.clientWidth ? crt : bounds?.clientWidth ? bounds : hit
  )?.getBoundingClientRect()
  const cx = target ? target.left + target.width * 0.5 : innerWidth * 0.5
  const cy = target ? target.top + target.height * 0.5 : innerHeight * 0.5
  const size = target
    ? Math.min(
        0.22,
        Math.max(
          0.035,
          Math.min(target.width / box.width, target.height / box.height) * 0.86
        )
      )
    : 0.9
  const ink = object ? accents[object] : '#ffd78a'
  const style = root().style
  style.setProperty('--home-x', cx - box.left - box.width * 0.5 + 'px')
  style.setProperty('--home-y', cy - box.top - box.height * 0.5 + 'px')
  style.setProperty('--home-size', String(size))
  style.setProperty('--home-tint', ink)
  style.setProperty('--home-center', cx + 'px ' + cy + 'px')
}

// Both local fields and the separate /papers route use this same hand-off.
// Capture a single panel, never duplicate the live DOM or its focus targets.
export function returnToRoom(object: Domain | undefined, navigate: () => void) {
  if (pending) {
    pending.skipTransition()
    return
  }
  const sheet =
    document.querySelector<HTMLElement>(
      '#rei-studio .record > :is(.research,.layout,.gameShelf,.catCabinet)'
    ) ??
    document.querySelector<HTMLElement>('#rei-studio .record') ??
    document.querySelector<HTMLElement>('#rei-studio')
  const still =
    matchMedia('(prefers-reduced-motion: reduce)').matches ||
    read('pause') === '1'
  store('boot', '1')
  if (!sheet || still || document.hidden) {
    navigate()
    if (object) requestAnimationFrame(() => revealEntry(object))
    return
  }
  if (!document.startViewTransition) {
    // Basic fallback for engines without same-document transitions.
    if (!sheet.animate) {
      navigate()
      return
    }
    const animation = sheet.animate(
      [
        { opacity: 1, transform: 'scale(1)' },
        { opacity: 0, transform: 'scale(.94)' }
      ],
      { duration: 170, easing: 'ease-in' }
    )
    animation.finished.then(() => {
      navigate()
      requestAnimationFrame(() => revealEntry(object))
    }, navigate)
    return
  }
  const old = sheet.getBoundingClientRect()
  let timer = 0,
    navigated = false,
    interrupted = false
  const update = async () => {
    if (navigated) return
    navigated = true
    const ready = new Promise<void>(resolve => {
      onReady = resolve
      timer = window.setTimeout(resolve, 550)
    })
    navigate()
    await ready
    window.clearTimeout(timer)
    onReady = undefined
    window.scrollTo({ top: 0, behavior: 'instant' })
    destination(object, old)
  }
  const html = root()
  html.dataset.homeMotion = object ?? 'studio'
  sheet.style.viewTransitionName = 'rei-window'
  function interrupt() {
    interrupted = true
    pending?.skipTransition()
  }
  function clean() {
    window.clearTimeout(timer)
    window.removeEventListener('pointerdown', interrupt, true)
    window.removeEventListener('keydown', interrupt, true)
    sheet?.style.removeProperty('view-transition-name')
    delete html.dataset.homeMotion
    for (const key of ['x', 'y', 'size', 'tint', 'center'])
      html.style.removeProperty('--home-' + key)
    pending = undefined
    onReady = undefined
  }
  try {
    const effect = document.startViewTransition(update)
    pending = effect
    window.addEventListener('pointerdown', interrupt, true)
    window.addEventListener('keydown', interrupt, true)
    effect.finished.then(() => {
      clean()
      if (!document.hidden && !interrupted) revealEntry(object)
    }, clean)
  } catch {
    clean()
    if (!navigated) navigate()
  }
}
