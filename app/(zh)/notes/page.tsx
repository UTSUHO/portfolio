import NotesIndex from '@/app/notes/_components/notes-index'
import { meta } from '@/lib/metadata'

export const metadata = meta(
  'zh',
  '/notes',
  ['笔记', 'Notes'],
  [
    '关于软件开发、交互与游戏设计的笔记。',
    'Field notes on software, interaction and game design.'
  ]
)
export default function Page() {
  return <NotesIndex lang="zh" />
}
