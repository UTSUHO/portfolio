import { word, type Locale } from '@/lib/locale'
import type { Work } from '@/lib/data/works'
import { getLibraryEntryBySlug } from '@/lib/data/library'
import { dossierFor } from '@/lib/data/projects'
import { WorkFrame } from './WorkFrame'
import Personal from './Personal'
import Technical from './Technical'

// The studio owns the presentation. Only the link label crosses the archive boundary.
export default function WorkPage({ lang, work }: { lang: Locale; work: Work }) {
  const archive = getLibraryEntryBySlug(work.id)
  return (
    <WorkFrame
      lang={lang}
      item={work}
      archive={
        archive && {
          number: archive.number,
          title: word(lang, archive.file.title)
        }
      }
    >
      {work.scope === 'personal' ? (
        <Personal lang={lang} work={work} />
      ) : (
        <Technical lang={lang} work={work} file={dossierFor(work.id)} />
      )}
    </WorkFrame>
  )
}
