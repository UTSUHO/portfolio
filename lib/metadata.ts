import type { Metadata } from 'next'
import { pathFor, word, type Locale, type Copy } from './locale'

const domain =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.VERCEL_PROJECT_PRODUCTION_URL ||
  process.env.VERCEL_URL ||
  'http://localhost:4070'
export const origin = new URL(
  domain.startsWith('http') ? domain : 'https://' + domain
)
export const homeTitle: Copy = [
  'Rei Utsuho · 像素工作室',
  'Rei Utsuho · Pixel Studio'
]
export const intro: Copy = [
  '我写软件、做图形实验、设计桌游、翻译日文游戏，也研究模型如何读懂故事。',
  'I write software, experiment with graphics, design games, translate Japanese and study how models understand stories.'
]

export function meta(
  lang: Locale,
  path: string,
  heading: Copy,
  summary: Copy = intro
): Metadata {
  return pageMetadata(
    lang,
    path,
    word(lang, heading),
    word(lang, summary),
    true
  )
}

export function noteMeta(slug: string, heading: string, summary: string) {
  return pageMetadata('zh', '/notes/' + slug, heading, summary, false)
}

function pageMetadata(
  lang: Locale,
  path: string,
  heading: string,
  description: string,
  translated: boolean
): Metadata {
  const title = heading + (path === '/' ? '' : ' · Rei Utsuho')
  const url = pathFor(lang, path)
  return {
    title,
    description,
    metadataBase: origin,
    alternates: {
      canonical: url,
      languages: translated
        ? { 'zh-CN': path, en: pathFor('en', path), 'x-default': path }
        : undefined
    },
    openGraph: {
      type: 'website',
      siteName: 'Rei Utsuho',
      title,
      description,
      url,
      locale: lang === 'zh' ? 'zh_CN' : 'en_US',
      images: ['/studio/room.webp']
    }
  }
}
