import type { Metadata } from 'next'
import { cv } from '@/lib/data/resume'
import Curriculum from './Curriculum'

export const metadata: Metadata = {
  title: '个人简历 · Curriculum Vitae',
  robots: { index: false, follow: false, noarchive: true },
  referrer: 'no-referrer'
}

export default function Page() {
  return <Curriculum data={cv} />
}
