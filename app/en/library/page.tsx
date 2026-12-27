import LibraryIndex from '@/app/library/_components/library-index'
import { meta } from '@/lib/metadata'

export const metadata = meta(
  'en',
  '/library',
  ['资料库', 'Library'],
  [
    '按类别和状态查找项目档案，阅读开发记录、规则对照、译例与设计原稿。',
    'Browse project archives with implementation notes, rule tables, translation examples and original design materials.'
  ]
)
export default function Page() {
  return <LibraryIndex lang="en" />
}
