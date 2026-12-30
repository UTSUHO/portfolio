import { getLibraryEntryBySlug } from '@/lib/data/library'
import { works } from '@/lib/data/works'
import { dossierFor } from '@/lib/data/projects'
import { contributions } from '@/lib/data/contributions'
import { word, type Locale } from '@/lib/locale'
import SearchIndex from '@/app/_archive/SearchIndex'

export default function LibraryIndex({ lang }: { lang: Locale }) {
  // Every work has a presentation. A registered file adds a second, direct
  // destination to the same entry without creating a second catalogue row.
  const entries = works.map(work => {
    const file = getLibraryEntryBySlug(work.id)
    const system = work.format === 'drawing' ? dossierFor(work.id).system : ''
    return {
      slug: work.id,
      scope: work.scope,
      title: word(lang, work.title),
      description: word(lang, contributions[work.id] ?? work.intro),
      number: file?.number ?? work.id,
      category: file?.category ?? work.field[1],
      type: file?.type ?? work.format,
      status: file?.status,
      tags: file?.tags ?? (system ? system.split(' · ') : []),
      image: file?.thumbnail,
      date: String(work.year),
      archive: file && word(lang, file.file.title)
    }
  })
  return <SearchIndex entries={entries} lang={lang} />
}
