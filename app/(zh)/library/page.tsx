import LibraryIndex from '@/app/library/_components/library-index'
import { meta } from '@/lib/metadata'

export const metadata = meta(
  'zh',
  '/library',
  ['资料库', 'Library'],
  [
    '按非商用创作与工作项目浏览作品，查看工程图纸、游戏手册、翻译与设计作品及详细档案。',
    'Browse personal and professional projects, from engineering drawings and game manuals to translations, designs and supporting files.'
  ]
)
export default function Page() {
  return <LibraryIndex lang="zh" />
}
