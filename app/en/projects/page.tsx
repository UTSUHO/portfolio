import Folio from '@/app/_works/Folio'
import { meta } from '@/lib/metadata'

export const metadata = meta(
  'en',
  '/projects',
  ['作品目录', 'Works'],
  [
    '浏览 Rei Utsuho 的软件工程、图形、游戏设计、翻译与视觉设计项目。',
    'Explore engineering, graphics, game design, translation and visual design by Rei Utsuho.'
  ]
)
export default function Page() {
  return <Folio lang="en" />
}
