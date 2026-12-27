import { libraryEntries } from '@/lib/data/library'
import { word, type Locale } from '@/lib/locale'
import SearchIndex from '@/app/_archive/SearchIndex'

export default function LibraryIndex({ lang }: { lang: Locale }) {
  const entries = libraryEntries.map(e => {
    return {
      slug: e.slug,
      title: word(lang, e.file.title),
      description: word(lang, e.file.summary),
      number: e.number,
      category: e.category,
      type: e.type,
      status: e.status,
      tags: e.tags,
      image: e.thumbnail,
      date: e.date
    }
  })
  return <SearchIndex entries={entries} lang={lang} />
}
