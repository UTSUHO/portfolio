import { notFound } from 'next/navigation'
import { notes, getNoteBySlug } from '@/lib/data/notes'
import { noteMeta } from '@/lib/metadata'
import Article from '@/app/notes/_components/article'

export const dynamicParams = false
export const generateStaticParams = () => notes.map(({ slug }) => ({ slug }))

type Props = { params: Promise<{ slug: string }> }
async function lookup({ params }: Props) {
  const { slug } = await params
  return getNoteBySlug(slug) ?? notFound()
}
export async function generateMetadata(props: Props) {
  const n = await lookup(props)
  return noteMeta(n.slug, n.title[0], n.excerpt[0])
}
export default async function Page(props: Props) {
  return <Article note={await lookup(props)} />
}
