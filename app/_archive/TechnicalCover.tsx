import type { Locale } from '@/lib/locale'
import { Plate } from '../_art/Plate'

export function TechnicalCover({ id, lang }: { id: string; lang: Locale }) {
  return <Plate id={id} lang={lang} label="" still />
}
