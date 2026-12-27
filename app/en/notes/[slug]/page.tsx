import { notFound } from 'next/navigation'
import { notes, getNoteBySlug } from '@/lib/data/notes'
import { meta } from '@/lib/metadata'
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
  return meta('en', '/notes/' + n.slug, n.title, n.excerpt)
}
export default async function Page(props: Props) {
  return <Article lang="en" note={await lookup(props)} />
}
