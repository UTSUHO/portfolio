import type { Locale } from '@/lib/locale'
import type { PlateName } from '@/lib/data/types/notes'
import { NotePlate } from './NotePlate'
import { Tactics } from '../_art/Tactics'
import { TechnicalCover } from './TechnicalCover'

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
      ) : slug === 'srpg' ? (
        <Tactics lang={lang} ranged={false} />
      ) : image ? (
        <img src={image} loading="lazy" alt="" />
      ) : (
        <TechnicalCover id={slug} lang={lang} />
      )}
    </div>
  )
}
