import { notFound } from 'next/navigation'
import { meta } from '@/lib/metadata'
import { libraryEntries, getLibraryEntryBySlug } from '@/lib/data/library'
import ProjectFile from '@/app/_archive/ProjectFile'

export const dynamicParams = false
export const generateStaticParams = () =>
  libraryEntries.map(({ slug }) => ({ slug }))
type Props = { params: Promise<{ slug: string }> }

async function lookup({ params }: Props) {
  return getLibraryEntryBySlug((await params).slug) ?? notFound()
}
export async function generateMetadata(props: Props) {
  const entry = await lookup(props)
  return meta(
    'zh',
    '/library/' + entry.slug,
    entry.file.title,
    entry.file.summary
  )
}
export default async function Page(props: Props) {
  return <ProjectFile lang="zh" entry={await lookup(props)} />
}
