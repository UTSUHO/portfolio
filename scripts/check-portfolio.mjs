// Verification for the App Router production output. Run after yarn build.
// Read the generated HTML, Flight data and each public page's script list.
// Never log a private name, a contact address or a fragment of the CV.
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import {
  QUICK_DURATION,
  GRID_OPEN,
  REVEAL_AT,
  DOCK_START,
  DOCK_END,
  branchAt,
  swingAngle
} from '../app/_studio/swing.js'

// One revolution in one second, even when rAF skips a frame. Check an actual
// arm relative to its pivot, since matching the dial at both ends isn't enough.
assert.equal(QUICK_DURATION, 1000)
assert(0 < GRID_OPEN && GRID_OPEN < REVEAL_AT && REVEAL_AT < DOCK_START)
assert(DOCK_START < DOCK_END && DOCK_END < QUICK_DURATION)
const start = swingAngle(0)
for (const ms of [0, 17, 123, 250, 500, 750, 916, 1000]) {
  const angle = swingAngle(ms)
  const expected = start + (2 * Math.PI * ms) / 1000
  assert(Math.abs(angle - expected) < 1e-10)
  const [[x, y]] = branchAt(angle)
  assert(
    Math.hypot(
      x - 0.5 - 0.6 * Math.cos(expected),
      y - 0.6 * Math.sin(expected)
    ) < 1e-10
  )
}

const read = path => readFileSync(path, 'utf8')
const root = '.next/server/app'
const pageFile = (path, ext = 'html') =>
  join(root, (path === '/' ? 'index' : path) + '.' + ext)
const html = path => read(pageFile(path))
const matches = (markup, pattern) =>
  Array.from(markup.matchAll(pattern), match => match[1])
const tags = (markup, tag) =>
  matches(markup, new RegExp('(<' + tag + '\\b[^>]*>)', 'gi'))
const attr = (tag, key) =>
  new RegExp('\\b' + key + '="([^"]*)"', 'i')
    .exec(tag)?.[1]
    ?.replaceAll('&amp;', '&')
const paths = (...parts) =>
  parts.flatMap(path => [path, path === '/' ? '/en' : '/en' + path])

assert(
  existsSync(join(root, 'sitemap.xml.body')),
  'Missing production output. Run yarn build first.'
)
const sitemap = read(join(root, 'sitemap.xml.body'))
const locations = matches(sitemap, /<loc>([^<]+)<\/loc>/g).map(
  url => new URL(url)
)
const origin = locations[0].origin
const urls = new Set(locations.map(url => url.pathname))
const publicPaths = [...urls]
// Compare the exact spelling even when the build runs on a case-insensitive disk.
const publicFiles = new Set(
  readdirSync('public', { recursive: true }).map(file =>
    file.replaceAll('\\', '/')
  )
)
for (const file of [
  'city.webp',
  'summit.webp',
  'harbor.webp',
  'window.png',
  'boot.bin',
  'saigyou-ayakashi-moon.webp',
  'saigyou-ayakashi-sun.webp',
  'jacket.webp',
  'room.webp',
  'raven.webp'
]) {
  assert(publicFiles.has('studio/' + file), 'Missing studio asset ' + file)
}
assert.equal(locations.length, urls.size, 'Duplicate sitemap URL')
assert(locations.every(url => url.origin === origin))
assert(!sitemap.includes('/resume'))
for (const route of paths(
  '/',
  '/projects',
  '/library',
  '/notes',
  '/papers',
  '/ai-training-showcase'
))
  assert(urls.has(route), route)
const built = Object.keys(
  JSON.parse(read('.next/prerender-manifest.json')).routes
).filter(p => !p.startsWith('/_') && p !== '/sitemap.xml')
assert.deepEqual(
  new Set(built),
  new Set([...urls, '/resume']),
  'Unexpected or missing static page'
)
const work = ['14', '15', '11', '12', '13', '10', '09', '08', '06'].map(
  id => '/projects/' + id
)
const personal = [
  'pix',
  'srpg',
  'mead-of-poetry',
  'touhou-m1-comedy-series',
  'humankind',
  '1984-dust-jacket-design',
  'madarazakura'
].map(slug => '/projects/' + slug)
const registered = (directory, prefix) =>
  readdirSync('lib/data/' + directory)
    .filter(file => file.endsWith('.ts') && file !== 'types.ts')
    .map(file => prefix + file.slice(0, -3))
const notes = registered('notebook', '/notes/')
const records = registered('records', '/library/')
assert(notes.length > 0)
assert.equal(
  urls.size,
  2 * (6 + work.length + personal.length + notes.length + records.length)
)
for (const path of paths(...work, ...personal, ...notes, ...records))
  assert(urls.has(path), path)

const cv = html('/resume').split('<script>')[0]
const names = matches(
  cv.match(/<h1 class="cvName">(.*?)<\/h1>/)?.[1] || '',
  /<span [^>]*>([^<]*)<\/span>/g
)
const mail = matches(cv, /href="mailto:([^"]+)"/g)
assert.equal(names.length, 2)
assert.equal(mail.length, 1)
assert.match(cv, /name="robots" content="[^"]*noindex/)
assert.match(cv, /name="referrer" content="no-referrer"/)
assert(!cv.includes('rel="alternate"'))
const [defaultRows, early] = cv.split('<details class="cvEarly">')
const projects = markup =>
  tags(markup, 'section').filter(tag => tag.includes('data-cv-project='))
assert.equal(
  projects(defaultRows).filter(tag => !tag.includes('cvShort')).length,
  5
)
assert.equal(
  projects(defaultRows).filter(tag => tag.includes('cvShort')).length,
  3
)
assert.equal(projects(early.split('</details>')[0]).length, 2)
assert.equal(projects(cv).length, 10)
const links = tags(cv, 'a')
for (const [prefix, count] of [
  ['/projects/', 13],
  ['/library/', 0],
  ['https://arxiv.org/abs/', 2]
]) {
  const rows = links.filter(
    a =>
      attr(a, 'href')?.startsWith(prefix) &&
      (prefix !== '/projects/' || a.includes('data-cv-entry'))
  )
  assert.equal(rows.length, count, 'CV links to ' + prefix)
}
assert(links.every(a => attr(a, 'rel')?.includes('noreferrer')))
assert(links.every(a => !attr(a, 'href')?.includes('resume')))

const chunks = new Set(),
  assets = new Set()
function verifyPublic(payload, source) {
  const privateRecord = [...names, ...mail].some(text =>
    payload.toLowerCase().includes(text.toLowerCase())
  )
  assert(!privateRecord, 'CV-only data in ' + source)
  assert(!/\/resume(?:$|[\\\/"?#'\s])/.test(payload), 'CV route in ' + source)
  assert(
    !/api-disruptor|codequeen|project-queen-plan-phase/i.test(payload),
    'Retired project in ' + source
  )
}

for (const path of [...publicPaths, '/resume']) {
  const doc = html(path)
  const body = doc.split('<script>')[0]
  if (path !== '/resume') {
    const en = path === '/en' || path.startsWith('/en/')
    const zh = en ? path.slice(3) || '/' : path
    const english = zh === '/' ? '/en' : '/en' + zh
    const meta = tags(body, 'link')
    assert.equal(attr(tags(body, 'html')[0], 'lang'), en ? 'en' : 'zh-CN', path)
    for (const [language, target] of [
      ['canonical', path],
      ['zh-CN', zh],
      ['en', english],
      ['x-default', zh]
    ]) {
      const link = meta.find(tag =>
        language === 'canonical'
          ? attr(tag, 'rel') === 'canonical'
          : attr(tag, 'hreflang') === language
      )
      assert(link, path + ' has no ' + language + ' metadata')
      const actual = new URL(attr(link, 'href'))
      assert.equal(actual.pathname, target, path + ' ' + language)
      assert.equal(actual.origin, origin, path + ' origin')
    }
    verifyPublic(doc, path + ' HTML')
    verifyPublic(read(pageFile(path, 'rsc')), path + ' RSC')
    for (const tag of tags(doc, 'script')) {
      const src = attr(tag, 'src')
      if (src?.startsWith('/_next/static/'))
        chunks.add(decodeURIComponent(new URL(src, origin).pathname.slice(7)))
    }
    if (work.includes(zh) || zh === '/projects/pix')
      assert.equal(matches(body, /data-drawing="([0-9])"/g).length, 3, path)
  }
  for (const tag of [...tags(body, 'a'), ...tags(body, 'img')]) {
    const link = attr(tag, tag.startsWith('<img') ? 'src' : 'href')
    if (!link || !link.startsWith('/')) continue
    const target = decodeURIComponent(new URL(link, origin).pathname)
    if (urls.has(target)) continue
    assert(
      publicFiles.has(target.slice(1)),
      path + ' points to missing destination ' + target
    )
    assets.add(target)
  }
}

for (const file of chunks) verifyPublic(read(join('.next', file)), file)
assert(chunks.size > 0, 'No public JS bundles found')
for (const folder of [work, personal]) {
  for (const prefix of ['', '/en']) {
    const group = folder.map(item => prefix + item)
    for (const [i, route] of group.entries()) {
      const nav = html(route).match(
        /<nav class="neighbors"[^>]*>(.*?)<\/nav>/
      )?.[1]
      assert(nav, route + ' missing adjacent works')
      const adjacent = tags(nav, 'a')
        .filter(link => attr(link, 'class') !== 'count')
        .map(link => attr(link, 'href'))
      assert.deepEqual(
        adjacent,
        [group[i - 1], group[i + 1]].filter(Boolean),
        route
      )
    }
  }
}
for (const note of notes) {
  const ids = route =>
    matches(html(route), /data-section(?:="")? id="([^"]+)"/g)
  assert(ids(note).length, note + ' has no headings')
  assert.deepEqual(ids(note), ids('/en' + note), note)
  for (const url of paths(note)) {
    const doc = html(url).split('<script>')[0]
    assert(doc.includes('class="note-body"'), url)
    assert.deepEqual(
      matches(doc, /href="#(section-\d+)"/g),
      ids(url),
      url + ' contents'
    )
  }
}

for (const prefix of ['', '/en']) {
  for (const route of ['/notes', '/library', '/projects', '/papers']) {
    const doc = html(prefix + route)
    for (const part of ['paneHead bar', 'strips', 'index-foot'])
      assert(doc.includes('class="' + part + '"'), route + ' ' + part)
    assert(!doc.includes('class="archive-wrap"'))
  }
  for (const path of records) {
    const file = prefix + path
    const project = prefix + path.replace('/library/', '/projects/')
    const overview = html(project).split('<script>')[0]
    const archive = html(file).split('<script>')[0]
    assert(
      overview.includes('class="caseSheet"') &&
        !overview.includes('class="project-file"'),
      project
    )
    assert(
      archive.includes('class="project-file"') &&
        !archive.includes('class="caseSheet"'),
      file
    )
    assert(
      archive.includes('href="' + project + '?from=library"'),
      file + ' to overview'
    )
    assert(
      overview.includes('href="' + file + '?from=work"'),
      project + ' to archive'
    )
    const chapters = matches(archive, /<h2 data-section="" id="([^"]+)"/g)
    assert(
      chapters.length > 0 && new Set(chapters).size === chapters.length,
      file + ' sections'
    )
    const contents = archive.match(
      /<nav class="file-contents"[^>]*>(.*?)<\/nav>/
    )?.[1]
    assert(contents, file + ' missing file contents')
    assert.deepEqual(
      matches(contents, /href="#([^"]+)"/g),
      chapters,
      file + ' contents'
    )
  }
}

const { redirects } = JSON.parse(read('.next/routes-manifest.json'))
for (const prefix of ['', '/en']) {
  const home = html(prefix || '/')
  assert.equal(matches(home, /data-object="([^"]+)"/g).length, 4)
  assert(!/line_sequence_classified|madarazakura\.rar|\.glb\b/.test(home))
  for (const route of ['/projects', '/projects/madarazakura']) {
    const covers = tags(html(prefix + route), 'img').map(tag =>
      attr(tag, 'src')
    )
    for (const variant of ['moon', 'sun'])
      assert(
        covers.includes('/studio/saigyou-ayakashi-' + variant + '.webp'),
        prefix + route + ' missing the ' + variant + ' cover'
      )
  }
  assert.equal(
    matches(html(prefix + '/projects'), /class="folioEntry" id="work-([^"]+)"/g)
      .length,
    3
  )
  for (const [old, next, status] of [
    ['/library/api-disruptor', '/projects', 307],
    ['/library/codequeen', '/library/srpg', 308],
    ['/notes/project-queen-plan-phase', '/notes/srpg-devlog', 308]
  ]) {
    const redirect = redirects.find(r => r.source === prefix + old)
    assert.equal(redirect?.destination, prefix + next, old)
    assert.equal(redirect.statusCode, status, old)
  }
}
const archived = [...publicFiles].some(file => /api-disruptor/i.test(file))
assert(!archived, 'Archived materials found in public/')
console.log(
  `Verified ${urls.size} public URLs, ${
    2 * (work.length + personal.length)
  } work pages, ${2 * records.length} archive pages, ${
    notes.length
  } bilingual notes, 6 redirects, 250 boot frames and a 1 s full turn.`
)
console.log(
  'Verified the standalone CV (5 + 3 + 2), ' +
    chunks.size +
    ' public JS bundles and ' +
    assets.size +
    ' linked assets.'
)
