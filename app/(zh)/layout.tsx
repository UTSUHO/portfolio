import type { ReactNode } from 'react'
import Document from '@/app/_shared/Document'

export default function Layout({ children }: { children: ReactNode }) {
  return <Document lang="zh">{children}</Document>
}
