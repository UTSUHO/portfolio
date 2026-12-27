import { notFound } from 'next/navigation'
import { meta } from '@/lib/metadata'
import { works, workPath } from '@/lib/data/works'
import WorkPage from '@/app/_works/WorkPage'

export const dynamicParams = false
export function generateStaticParams() {
  return works.map(w => ({ id: w.id }))
}
type Props = { params: Promise<{ id: string }> }
async function lookup({ params }: Props) {
  const { id } = await params
  return works.find(w => w.id === id) ?? notFound()
}
export async function generateMetadata(props: Props) {
  const work = await lookup(props)
  return meta('zh', workPath('zh', work), work.title, work.intro)
}
export default async function Page(props: Props) {
  const work = await lookup(props)
  return <WorkPage lang="zh" work={work} />
}
