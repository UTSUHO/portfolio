import { pathFor, type Locale } from '@/lib/locale'

// Copy only the choices that belong to the page we're going back to.
// Carry a source key instead of nesting an arbitrary return URL.
const archiveKeys = ['type', 'status', 'sort', 'dir', 'page', 'display']
const workKeys = ['view', 'demo', 'pin', 'leaf', 'jacket', 'clip', 'craft']
const sources = ['engineering', 'games', 'collection', 'projects']

export function indexOptions(params: URLSearchParams, notes = false) {
  return pick(
    params,
    notes ? ['type', 'tag', 'sort', 'dir', 'page', 'display'] : archiveKeys
  )
}
function pick(params: URLSearchParams, keys: string[]) {
  const query = new URLSearchParams()
  for (const key of keys) {
    const value = params.get(key)
    if (value) query.set(key, value.slice(0, 80))
  }
  return query
}
export function fileLink(lang: Locale, id: string, params: URLSearchParams) {
  const from = params.get('from') || ''
  const archive = from === 'library'
  const query = pick(params, archive ? archiveKeys : workKeys)
  query.set('from', archive ? 'library' : 'work')
  if (sources.includes(from)) query.set('source', from)
  return pathFor(lang, '/library/' + id + '?' + query)
}
export function presentationLink(
  lang: Locale,
  id: string,
  params: URLSearchParams
) {
  const cameFromWork = params.get('from') === 'work'
  const from = params.get('source') || ''
  const query = pick(params, cameFromWork ? workKeys : archiveKeys)
  if (!cameFromWork) query.set('from', 'library')
  else if (sources.includes(from)) query.set('from', from)
  return pathFor(lang, '/projects/' + id + (query.size ? '?' + query : ''))
}
