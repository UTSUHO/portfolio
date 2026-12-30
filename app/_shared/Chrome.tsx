'use client'

import { useCallback, useEffect, type ReactNode, type MouseEvent } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { returnToRoom } from './returnToRoom'
import {
  type Domain,
  domains,
  entrances,
  type Locale,
  domainPath,
  pathFor,
  word,
  local
} from '@/lib/locale'
import { Wordmark } from './wordmark'
import {
  previousIsStudio,
  read,
  store,
  useLocationSuffix,
  useReturnFocus
} from './location'

export function LanguageKeys({
  lang,
  path,
  onChange
}: {
  lang: Locale
  path?: string
  onChange?: (v: Locale) => void
}) {
  const suffix = useLocationSuffix()
  useEffect(() => {
    if (onChange) return
    const saved = read('language-scroll')
    if (!saved) return
    store('language-scroll', '')
    const [target, fraction, at] = saved.split('|')
    if (
      target !== location.pathname ||
      location.hash ||
      Date.now() - Number(at) > 90000
    )
      return
    const ratio = Number(fraction)
    if (!(ratio > 0 && ratio <= 1)) return
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        window.scrollTo({
          top: ratio * (document.documentElement.scrollHeight - innerHeight),
          behavior: 'instant'
        })
      })
    })
    return () => cancelAnimationFrame(frame)
  }, [onChange])
  function switchLanguage(event: MouseEvent, next: Locale) {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
    event.preventDefault()
    if (lang === next) return
    if (onChange) {
      onChange(next)
      return
    }
    const target = new URL(pathFor(next, path || '/'), location.origin)
    target.search = location.search
    target.hash = location.hash
    const sections = document.querySelectorAll<HTMLElement>('[data-section]')
    const currentChapter = document.querySelector<HTMLAnchorElement>(
      '.reader-toc a[aria-current="location"]'
    )
    if (currentChapter) target.hash = currentChapter.hash
    else if (sections.length) {
      const heading = Array.from(sections)
        .filter(h => h.getBoundingClientRect().top < innerHeight * 0.26)
        .pop()
      if (heading) target.hash = heading.id
    }
    const height = document.documentElement.scrollHeight - innerHeight
    if (!target.hash && height > 0 && scrollY > 0)
      store(
        'language-scroll',
        [target.pathname, Math.min(1, scrollY / height), Date.now()].join('|')
      )
    location.replace(target.href)
  }
  return (
    <div className="languageKeys" role="group" aria-label="语言 / Language">
      {(['zh', 'en'] as const).map(l => {
        const label = l === 'zh' ? '中文' : 'EN'
        const props = {
          lang: l === 'zh' ? 'zh-CN' : 'en',
          'aria-label': l === 'zh' ? '简体中文' : 'English',
          onClick: (e: MouseEvent) => switchLanguage(e, l)
        }
        return onChange ? (
          <button key={l} type="button" {...props} aria-pressed={lang === l}>
            {label}
          </button>
        ) : (
          <a
            key={l}
            {...props}
            aria-current={lang === l ? 'true' : undefined}
            href={pathFor(l, path || '/') + suffix}
          >
            {label}
          </a>
        )
      })}
    </div>
  )
}

export type BackTarget = { label: string; href: string }

export function Header({
  lang,
  path,
  back,
  action,
  children
}: {
  lang: Locale
  path: string
  back?: BackTarget
  action?: () => void
  children?: ReactNode
}) {
  return (
    <header className="paneHead bar">
      <Link
        prefetch={false}
        className="signature"
        href={pathFor(lang, '/')}
        onNavigate={
          action
            ? e => {
                e.preventDefault()
                action()
              }
            : undefined
        }
        aria-label={local(lang, 'Rei Utsuho 工作室', 'Rei Utsuho studio')}
      >
        <Wordmark />
        <span className="code">DIGITAL IRONSMITH</span>
      </Link>
      {!path.startsWith('/notes/') && <LanguageKeys lang={lang} path={path} />}
      {children ||
        (back && (
          <Link
            prefetch={false}
            className="back"
            href={back.href}
            onNavigate={
              action
                ? e => {
                    e.preventDefault()
                    action()
                  }
                : undefined
            }
          >
            <svg viewBox="0 0 30 16" aria-hidden="true">
              <path d="M2 8H29M9 1 2 8 9 15" />
            </svg>
            <span>{back.label}</span>
          </Link>
        ))}
    </header>
  )
}

export function Strip({
  lang,
  current,
  onSelect
}: {
  lang: Locale
  current?: Domain
  onSelect?: (d: Domain) => void
}) {
  return (
    <nav
      className="strips"
      aria-label={local(lang, '浏览领域', 'Browse fields')}
    >
      {entrances.map((d, i) => (
        <Link
          key={d}
          href={domainPath(lang, d)}
          replace={current === 'papers'}
          prefetch={false}
          aria-current={current === d ? 'page' : undefined}
          onNavigate={
            onSelect
              ? e => {
                  e.preventDefault()
                  onSelect(d)
                }
              : undefined
          }
        >
          <span className="code">0{i + 1}</span>
          {lang === 'en'
            ? ['Engineering', 'Games', 'Collection', 'Research'][i]
            : word(lang, domains[d])}
        </Link>
      ))}
    </nav>
  )
}

const footerItems = [
  {
    href: '/library',
    zh: '资料库',
    en: 'Library',
    icon: 'M0 2H1V1H7V3H15V4H16V12H15V13H1V12H0ZM2 5V6H14V5Z'
  },
  {
    href: '/notes',
    zh: '笔记',
    en: 'Notes',
    icon: 'M2 0H14V10H13V11H12V12H11V13H10V14H2ZM4 3V4H12V3ZM4 6V7H12V6ZM9 9V13L13 9Z'
  }
] as const

export function Footer({
  lang,
  path,
  children
}: {
  lang: Locale
  path: string
  children?: ReactNode
}) {
  return (
    <footer className="index-foot">
      {children ?? <span>© Rei Utsuho</span>}
      <nav aria-label={local(lang, '站点导航', 'Site navigation')}>
        {footerItems.map(({ href, zh, en, icon }) => (
          <Link
            key={href}
            prefetch={false}
            href={pathFor(lang, href)}
            aria-current={
              path === href
                ? 'page'
                : path.startsWith(href + '/')
                ? 'location'
                : undefined
            }
          >
            <svg viewBox="0 0 16 14" aria-hidden="true">
              <path d={icon} fillRule="evenodd" />
            </svg>
            {local(lang, zh, en)}
          </Link>
        ))}
      </nav>
    </footer>
  )
}

export function StudioFrame({
  lang,
  path,
  quiet = false,
  panorama = false,
  children
}: {
  lang: Locale
  path: string
  quiet?: boolean
  panorama?: boolean
  children: ReactNode
}) {
  return (
    <main
      id="rei-studio"
      className={panorama ? 'studio-frame panorama' : 'studio-frame'}
      lang={lang === 'zh' ? 'zh-CN' : 'en'}
    >
      <div className={quiet ? 'studio quiet' : 'studio'}>
        {children}
        {!panorama && <Footer lang={lang} path={path} />}
      </div>
    </main>
  )
}

export function studioBack(lang: Locale): BackTarget {
  return {
    label: local(lang, '返回工作室', 'Studio'),
    href: pathFor(lang, '/')
  }
}
export function Screen({
  lang,
  children,
  part,
  path,
  back,
  section
}: {
  lang: Locale
  children: ReactNode
  part: number
  path: string
  back?: BackTarget
  section?: Domain
}) {
  const target = back || studioBack(lang)
  const router = useRouter()
  const toStudio =
    target.href.split('?')[0] === pathFor(lang, '/') &&
    !target.href.includes('#')
  const close = useCallback(() => {
    returnToRoom(section, () => {
      if (previousIsStudio(lang)) router.back()
      else router.replace(target.href)
    })
  }, [section, lang, router, target.href])
  useReturnFocus()
  useEffect(() => {
    const esc = (e: KeyboardEvent) => {
      if (
        e.key !== 'Escape' ||
        e.defaultPrevented ||
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLSelectElement
      )
        return
      if (toStudio) close()
      else location.assign(target.href)
    }
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [target.href, toStudio, close])
  return (
    <StudioFrame lang={lang} path={path}>
      <div className="record" data-part={part}>
        <Header
          lang={lang}
          path={path}
          back={target}
          action={toStudio ? close : undefined}
        />
        {children}
        <Strip lang={lang} current={section} />
      </div>
    </StudioFrame>
  )
}
