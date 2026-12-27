import type { Locale } from '@/lib/locale'
import type { PlateName } from '@/lib/data/types/notes'
import { NotePlate } from './NotePlate'
import { Floppy } from '../_art/Floppy'
import { Microphone } from '../_art/Microphone'
import { Tactics } from '../_art/Tactics'

export function Cover({
  lang,
  slug,
  plate,
  image
}: {
  lang: Locale
  slug: string
  plate?: PlateName
  image?: string
}) {
  return (
    <div className={'archive-image image-' + slug} aria-hidden="true">
      {plate ? (
        <NotePlate plate={plate} />
      ) : slug === 'pix' ? (
        <Floppy />
      ) : slug === 'srpg' ? (
        <Tactics lang={lang} ranged={false} />
      ) : slug === 'touhou-m1-comedy-series' ? (
        <Microphone />
      ) : (
        <img src={image} loading="lazy" alt="" />
      )}
    </div>
  )
}
