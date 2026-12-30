// Keep the shelf order intact. Balance the pages before dividing each page
// into two rows, so adding a ninth item never leaves it on a page by itself.
export function shelfPages(count) {
  const pages = Math.max(1, Math.ceil(count / 8))
  const size = Math.floor(count / pages)
  const remainder = count % pages
  return Array.from({ length: pages }, (_, page) => {
    const start = page * size + Math.min(page, remainder)
    const length = size + (page < remainder ? 1 : 0)
    const split = count <= 4 ? null : start + Math.ceil(length / 2)
    return { start, split, end: start + length }
  })
}
