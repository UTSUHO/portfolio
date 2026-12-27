import { createElement, type ReactElement } from 'react'

// SVG instructions are rendered on both the server and the client. Rounding
// projected coordinates avoids platform-dependent trigonometric differences.
type Layer = {
  name: string
  props: Record<string, string | number>
  children: Layer[]
}
export const group = (): Layer => ({ name: 'g', props: {}, children: [] })
export function element(name: string, props: Layer['props'], parent: Layer) {
  const item: Layer = { name, props, children: [] }
  parent.children.push(item)
  return item
}
export function engrave({ children }: Layer): ReactElement[] {
  return children.map(({ name, props, children }, key) =>
    createElement(
      name,
      { key, ...props },
      ...engrave({ name, props, children })
    )
  )
}
