'use client'
import { useEffect, useSyncExternalStore } from 'react'
import { type Locale, domainPath, entrances, pathFor } from '@/lib/locale'

function adjacentURL(offset: -1 | 1) {
  const nav = window.navigation
  const index = nav?.currentEntry?.index ?? -1
  const href = index >= 0 ? nav.entries()[index + offset]?.url : null
  if (!href) return
  const url = new URL(href)
  if (url.origin === location.origin) return url
}

// Only traverse to a known desk entry. A shared link, language change or
// new tab may have an unrelated page (or no page) immediately behind it.
export function previousIsStudio(lang: Locale) {
  const previous = adjacentURL(-1)
  return previous?.pathname === pathFor(lang, '/') && !previous.hash
}

// After Back, the forward entry is the tab we actually closed. The desk's
// saved focus can still refer to a different object opened before switching.
export function returningObject(lang: Locale) {
  const forward = adjacentURL(1)
  if (!forward) return
  return entrances.find(
    d => domainPath(lang, d) === forward.pathname + forward.hash
  )
}

// The URL is the source of truth for shareable reading choices. Replace the
// current entry so flipping a page or changing language is not a back step.
export function changeOptions(options: Record<string, string | null>) {
  const url = new URL(location.href)
  for (const [key, value] of Object.entries(options)) {
    if (value) url.searchParams.set(key, value)
    else url.searchParams.delete(key)
  }
  history.replaceState(history.state, '', url)
  window.dispatchEvent(new Event('rei:options'))
}

const changes = ['popstate', 'pageshow', 'rei:options', 'hashchange']
function subscribe(sync: () => void) {
  changes.forEach(type => window.addEventListener(type, sync))
  return () => changes.forEach(type => window.removeEventListener(type, sync))
}
const getSuffix = () => location.search + location.hash
const empty = () => ''

// The same snapshot drives the active tab and real href values. Modified
// clicks (new tabs) retain the current chapter or studio field too.
export function useLocationSuffix() {
  return useSyncExternalStore(subscribe, getSuffix, empty)
}
export function useOptions() {
  return new URLSearchParams(useLocationSuffix().split('#')[0])
}

export function option<T extends string>(
  params: URLSearchParams,
  key: string,
  choices: readonly T[],
  fallback: T
) {
  const value = params.get(key)
  return choices.find(c => c === value) ?? fallback
}

export function read(key: string) {
  try {
    return sessionStorage.getItem('rei:' + key)
  } catch {
    return null
  }
}
export function store(key: string, value: string) {
  try {
    sessionStorage.setItem('rei:' + key, value)
  } catch {
    /* Disabled storage still allows direct links. */
  }
}

// A transient focus marker travels in this tab only. No referring URLs or
// identity data are included in links, history state or document referrers.
export function rememberFocus(id: string) {
  history.replaceState({ ...history.state, reiFocus: id }, '')
}
export function useReturnFocus() {
  useEffect(() => {
    let frame = 0
    function restore() {
      const id = history.state?.reiFocus
      if (typeof id !== 'string') return
      frame = requestAnimationFrame(() =>
        document.getElementById(id)?.focus({ preventScroll: true })
      )
    }
    restore()
    window.addEventListener('pageshow', restore)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pageshow', restore)
    }
  }, [])
}
