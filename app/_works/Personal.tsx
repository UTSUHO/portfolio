import { type Locale } from '@/lib/locale'
import { type Work } from '@/lib/data/works'
import { dossierFor } from '@/lib/data/projects'
import Technical from './Technical'
import Manual from './Manual'
import Journal from './Journal'
import Review from './Review'

export default function Personal({ lang, work }: { lang: Locale; work: Work }) {
  switch (work.format) {
    case 'manual':
      return <Manual lang={lang} tactics={work.id === 'srpg'} />
    case 'journal':
    case 'jacket':
      return <Journal lang={lang} id={work.id} />
    case 'review':
      return <Review lang={lang} />
    default:
      return <Technical lang={lang} work={work} file={dossierFor(work.id)} />
  }
}
