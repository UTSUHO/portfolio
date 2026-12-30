import type { MetadataRoute } from 'next'
import { origin } from '@/lib/metadata'
import { projects } from '@/lib/data/projects'
import { libraryEntries } from '@/lib/data/library'
import { resolveRelated } from '@/lib/data/related.server'
import { notes } from '@/lib/data/notes'
import { works, workPath } from '@/lib/data/works'
import { pathFor } from '@/lib/locale'

export default function sitemap(): MetadataRoute.Sitemap {
  // Resolve even the references on pages with no related-items panel.
  for (const item of [...projects, ...libraryEntries, ...notes])
    resolveRelated(item.related ?? [])
  const paths = [
    '/',
    '/library',
    '/notes',
    '/papers',
    '/ai-training-showcase',
    ...works.map(work => workPath('zh', work)),
    ...libraryEntries.map(entry => '/library/' + entry.slug)
  ]
  const bilingual = paths.flatMap(path => {
    const languages = {
      'zh-CN': new URL(path, origin).href,
      en: new URL(pathFor('en', path), origin).href
    }
    return Object.values(languages).map(url => ({
      url,
      alternates: { languages }
    }))
  })
  return [
    ...bilingual,
    ...notes.map(note => ({ url: new URL('/notes/' + note.slug, origin).href }))
  ]
}
