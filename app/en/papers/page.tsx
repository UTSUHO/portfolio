import Papers from '@/app/_research/Papers'
import { meta } from '@/lib/metadata'

export const metadata = meta(
  'en',
  '/papers',
  ['论文工作', 'Research'],
  [
    '参与 NKW 和 STAGE 的对照实验与参考实验，探索长篇叙事推理。',
    'Control and reference experiments for NKW and STAGE, two studies of long-form narrative reasoning.'
  ]
)
export default function Page() {
  return <Papers lang="en" />
}
