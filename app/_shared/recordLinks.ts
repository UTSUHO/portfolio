import { pathFor, type Locale, type Scope } from '@/lib/locale'

// Copy only the choices that belong to the page we're going back to.
// Carry a source key instead of nesting an arbitrary return URL.
const archiveKeys = [
  'scope',
  'type',
  'status',
  'sort',
  'dir',
  'page',
  'display',
  'item',
  'focus'
]
const workKeys = ['demo', 'pin', 'leaf', 'jacket']
const sources = ['engineering', 'games', 'collection', 'library']

// The retired index used from=projects and view=list on shared links.
function source(value: string | null) {
  return value === 'projects' ? 'library' : value || ''
}

function indexOptions(params: URLSearchParams) {
  const query = pick(params, archiveKeys)
  if (!query.has('display') && params.get('view') === 'list')
    query.set('display', 'list')
  return query
}
function pick(params: URLSearchParams, keys: string[]) {
  const query = new URLSearchParams()
  for (const key of keys) {
    const value = params.get(key)
    if (value) query.set(key, value.slice(0, 80))
  }
  return query
}
export function notesLink(lang: Locale, slug: string, params: URLSearchParams) {
  const query = pick(params, ['type', 'tag', 'sort', 'dir', 'page', 'display'])
  query.set('item', slug)
  const indexLang = params.get('indexLang') === 'en' ? 'en' : lang
  return pathFor(indexLang, '/notes?' + query)
}

export function libraryLink(
  lang: Locale,
  id: string,
  params: URLSearchParams,
  scope?: Scope
) {
  const query = indexOptions(params)
  if (scope) query.set('scope', scope)
  if (!query.has('item')) query.set('item', id)
  return pathFor(lang, '/library?' + query)
}

// Preserve a filtered list's original selection when browsing past its results.
export function adjacentQuery(
  params: URLSearchParams,
  id: string,
  fallback?: 'games' | 'collection'
) {
  const from = source(params.get('from'))
  if (from !== 'library' && from !== 'archive')
    return fallback ? '?from=' + fallback : ''
  const query = indexOptions(params)
  query.set('from', 'library')
  if ((query.has('type') || query.has('status')) && !query.has('item'))
    query.set('item', id)
  return '?' + query
}

export function fileLink(lang: Locale, id: string, params: URLSearchParams) {
  const from = source(params.get('from'))
  const query =
    from === 'library' || from === 'archive'
      ? indexOptions(params)
      : new URLSearchParams()
  if (from === 'archive') query.set('from', 'library')
  else {
    pick(params, workKeys).forEach((value, key) => query.set(key, value))
    query.set('from', 'work')
    if (sources.includes(from)) query.set('source', from)
  }
  return pathFor(lang, '/library/' + id + '?' + query)
}
export function presentationLink(
  lang: Locale,
  id: string,
  params: URLSearchParams
) {
  const cameFromWork = params.get('from') === 'work'
  const from = source(params.get('source'))
  const query = indexOptions(params)
  if (!cameFromWork) query.set('from', 'archive')
  else {
    pick(params, workKeys).forEach((value, key) => query.set(key, value))
    if (sources.includes(from)) query.set('from', from)
  }
  return pathFor(lang, '/projects/' + id + (query.size ? '?' + query : ''))
}
