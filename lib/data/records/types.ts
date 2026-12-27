import type { Copy } from '../../locale'

export type ReferenceTable = {
  columns: Copy[]
  rows: Copy[][]
}

export type Foldout = {
  src: string
  alt: Copy
  panels: { width: number; title: Copy; detail: Copy }[]
}

export type Chapter = {
  id: string
  heading: Copy
  paragraphs: Copy[]
  foldout?: Foldout
  table?: ReferenceTable
  code?: string
  pages?: [number, Copy][]
}

export type ProjectRecord = {
  title: Copy
  summary: Copy
  edition: Copy
  role: Copy
  chapters: Chapter[]
  resource?: { label: Copy; href: string; download?: boolean }
}
