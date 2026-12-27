import Training from '@/app/ai-training-showcase/Training'
import { meta } from '@/lib/metadata'

export const metadata = meta(
  'zh',
  '/ai-training-showcase',
  ['AI 训推平台演示', 'AI Training and Inference Demo'],
  [
    '通过模拟数据演示 GPU 资源使用率、集群编排和作业调度。',
    'Explore GPU utilization, orchestration and scheduling with simulated data.'
  ]
)
export default function Page() {
  return <Training lang="zh" />
}
