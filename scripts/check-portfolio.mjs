// Verification for the App Router production output. Run after yarn build.
// Read the generated HTML, Flight data and each public page's script list.
// Never log a private name, a contact address or a fragment of the CV.
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import sharp from 'sharp'
import { checkVista } from './studio/vista.mjs'
import { grid, pixelBox } from '../app/_studio/grid.ts'
import { schedule } from '../app/_studio/schedule.js'
import './studio/check-schedule.mjs'
import { withdrawnNotes } from '../lib/data/withdrawn-notes.js'
import { readingPosition } from '../app/notes/_components/progress.js'
import { shelfPages } from '../app/_studio/exhibitLayout.js'
import {
  QUICK_DURATION,
  GRID_OPEN,
  REVEAL_AT,
  DOCK_START,
  DOCK_END,
  branchAt,
  swingAngle
} from '../app/_studio/swing.js'

// The fifth item changes the layout for the entire collection, even if
// the last page of a longer collection contains only four books.
for (const [total, expected] of [
  [1, [[1]]],
  [2, [[2]]],
  [3, [[3]]],
  [4, [[4]]],
  [5, [[3, 2]]],
  [6, [[3, 3]]],
  [7, [[4, 3]]],
  [8, [[4, 4]]],
  [9, [[3, 2], [2, 2]]],
  [17, [[3, 3], [3, 3], [3, 2]]]
]) {
  let cursor = 0
  const rows = shelfPages(total).map(({ start, split, end }) => {
    assert.equal(start, cursor)
    cursor = end
    return split === null ? [end - start] : [split - start, end - split]
  })
  assert.deepEqual(rows, expected)
  assert.equal(cursor, total)
}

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

// A 1000px viewport reads 1696px of text. The 1000px between the first
// heading and the visible last line must be independent of the page footer.
const reading = (scroll, target) =>
  readingPosition(
    { top: 480 - scroll, height: 1696 },
    1000,
    scroll,
    [0, 460, 1010, 1420],
    target
  )
for (const [scroll, expected] of [
  [0, 0],
  [200, 0],
  [450, 25],
  [700, 50],
  [1199, 99],
  [1200, 100],
  [1700, 100],
  [450, 25]
]) {
  assert.equal(
    reading(scroll).percent,
    expected,
    'reading progress at ' + scroll
  )
}
assert.deepEqual(reading(1200), { section: 3, percent: 100 })
assert.equal(
  readingPosition({ top: -420, height: 1300 }, 910, 880, [0, 450, 910], 1)
    .section,
  1
)
assert.equal(
  readingPosition({ top: 267, height: 944 }, 1180, 0, [0]).percent,
  0
)
assert.equal(
  readingPosition({ top: 0, height: 240 }, 780, 300, [0]).percent,
  100
)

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
  'madarazakura.webp',
  'touhou-m1-stage.webp',
  'jacket.webp',
  'room.webp',
  'raven.webp'
]) {
  assert(publicFiles.has('studio/' + file), 'Missing studio asset ' + file)
}

// The background must remain complete when every prop is removed. Composite
// just the alpha masks, in paint order, to catch holes and hidden windows.
const background = ['vista', 'room', 'frame', 'desk']
const props = ['lamp', 'cat', 'engineering', 'games', 'papers']
assert.deepEqual(grid, { width: 836, height: 471 })
for (const theme of ['earth', 'habitat', 'cyber', 'magic', 'valhalla']) {
  const rects = JSON.parse(read('app/_studio/geometry/' + theme + '.json'))
  const slots = [...background, ...props]
  if (theme === 'cyber') slots.push('taskLight')
  const surface = new Uint8Array(1672 * 941)
  for (const slot of slots) {
    const file = 'studio/scenes/' + theme + '/' + slot + '.webp'
    const rect = rects[slot]
    assert(publicFiles.has(file), 'Missing studio layer ' + file)
    assert(
      Array.isArray(rect) && rect.length === 4 && rect.every(Number.isInteger),
      'Missing or invalid bounds for ' + file
    )
    const [x, y, w, h] = rect
    const tile = pixelBox(rect)
    assert.equal(tile.width, Math.round((x + w) / 2) - Math.round(x / 2))
    assert.equal(
      tile.height,
      Math.round(((y + h) * grid.height) / 941) -
        Math.round((y * grid.height) / 941)
    )
    assert(
      x >= 0 && y >= 0 && w > 0 && h > 0 && x + w <= 1672 && y + h <= 941,
      'Layer outside the studio canvas: ' + file
    )
    const image = sharp(join('public', file))
    const { format, width, height } = await image.metadata()
    if (slot === 'vista') {
      assert.equal(format, 'webp', file)
      checkVista(file, { width, height }, w, h)
      if (theme === 'earth') {
        for (const name of ['summit', 'harbor', 'city']) {
          const path = 'public/studio/' + name + '.webp'
          checkVista(path, await sharp(path).metadata(), w, h)
        }
      }
      // Only the alpha coverage test uses the logical canvas dimensions.
      image.resize(w, h, { fit: 'fill', kernel: 'nearest' })
    } else {
      assert.deepEqual([format, width, height], ['webp', w, h], file)
      assert(
        readFileSync(join('public', file)).includes(Buffer.from('VP8L')),
        'Re-export the foreground as lossless WebP: ' + file
      )
    }
    const alpha = await image
      .ensureAlpha()
      .extractChannel('alpha')
      .raw()
      .toBuffer()
    assert(alpha.includes(255), 'Empty studio layer ' + file)
    const index = background.indexOf(slot)
    if (index === -1) {
      assert(alpha.includes(0), 'Prop missing transparent cutout: ' + file)
      continue
    }
    for (let row = 0; row < h; row++) {
      const offset = (y + row) * 1672 + x
      for (let col = 0; col < w; col++) {
        if (alpha[row * w + col] === 255) surface[offset + col] = index + 1
      }
    }
  }
  assert(!surface.includes(0), theme + ' has gaps behind the props')
  background.forEach((slot, i) =>
    assert(surface.includes(i + 1), theme + ' hides the entire ' + slot)
  )
}

assert.equal(locations.length, urls.size, 'Duplicate sitemap URL')
assert(locations.every(url => url.origin === origin))
assert(!sitemap.includes('/resume'))
for (const index of paths('/projects'))
  assert(!urls.has(index), index + ' should redirect to the library')
for (const route of paths(
  '/',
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
const notebook = registered('notebook', '/notes/')
const withdrawn = withdrawnNotes.map(slug => '/notes/' + slug)
const notes = notebook.filter(path => !withdrawn.includes(path))
const records = registered('records', '/library/')
for (const path of withdrawn) {
  assert(notebook.includes(path), 'Missing saved draft ' + path)
  for (const url of paths(path)) {
    assert(!urls.has(url), 'Withdrawn note in sitemap ' + url)
    assert(!existsSync(pageFile(url)), 'Withdrawn note was rendered ' + url)
  }
}
assert.equal(
  urls.size,
  2 * (5 + work.length + personal.length + records.length) + notes.length
)
for (const path of [...paths(...work, ...personal, ...records), ...notes])
  assert(urls.has(path), path)

const cv = html('/resume').split('<script>')[0]
assert(!/\bpix\b/i.test(html('/resume')), 'Retired project in the CV')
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
assert.deepEqual(
  links
    .filter(link => attr(link, 'data-directory'))
    .map(link => attr(link, 'href'))
    .sort(),
  ['/library?scope=personal&display=list', '/library?scope=work&display=list']
)
for (const [prefix, count] of [
  ['/projects/', 12],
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
  for (const slug of withdrawnNotes)
    assert(!payload.includes(slug), 'Withdrawn note ' + slug + ' in ' + source)
  const privateRecord = [...names, ...mail].some(text =>
    payload.toLowerCase().includes(text.toLowerCase())
  )
  assert(!privateRecord, 'CV-only data in ' + source)
  assert(!/\/resume(?:$|[\\\/"?#'\s])/.test(payload), 'CV route in ' + source)
  assert(
    !/api-disruptor|codequeen|project-queen-plan-phase|\bpix\b/i.test(payload),
    'Retired project in ' + source
  )
}

function verifyNavigation(body, path, prefix) {
  const destinations = [prefix + '/library', prefix + '/notes']
  const footers = matches(
    body,
    /<footer class="index-foot">([\s\S]*?)<\/footer>/g
  )
  assert.equal(footers.length, 1, path + ' site footer')
  const links = tags(footers[0], 'a')
  assert.deepEqual(
    links.map(link => attr(link, 'href')),
    destinations,
    path + ' footer links'
  )
  for (const [i, href] of destinations.entries()) {
    const current =
      path === href ? 'page' : path.startsWith(href + '/') ? 'location' : undefined
    assert.equal(
      attr(links[i], 'aria-current'),
      current,
      path + ' current section'
    )
  }
  const header = body.match(
    /<header class="paneHead bar">([\s\S]*?)<\/header>/
  )?.[1]
  assert(header, path + ' studio header')
  for (const link of tags(header, 'a')) {
    // Language and back links may legitimately point to an index.
    if (attr(link, 'lang') || attr(link, 'class') === 'back') continue
    assert(
      !destinations.includes(attr(link, 'href')),
      path + ' duplicate header shortcut'
    )
  }
}

// React tolerates extension attributes on <html>. Check the attributes we own.
assert.equal(attr(tags(html('/_not-found'), 'html')[0], 'lang'), 'zh-CN')
for (const path of [...publicPaths, '/resume']) {
  const doc = html(path)
  const body = doc.split('<script>')[0]
  const rootTag = tags(body, 'html')[0]
  const en = path === '/en' || path.startsWith('/en/')
  assert.equal(attr(rootTag, 'lang'), en ? 'en' : 'zh-CN', path)
  assert.equal(attr(rootTag, 'data-scroll-behavior'), 'smooth', path)
  assert(
    !body.includes('作品目录'),
    path + ' still labels a separate works index'
  )
  if (path !== '/resume') {
    const zh = en ? path.slice(3) || '/' : path
    if (zh !== '/ai-training-showcase')
      verifyNavigation(body, path, en ? '/en' : '')
    const english = zh === '/' ? '/en' : '/en' + zh
    const meta = tags(body, 'link')
    const expected = [['canonical', path]]
    if (notes.includes(path)) {
      assert(!meta.some(tag => attr(tag, 'hreflang')), path + ' alternate')
    } else {
      expected.push(['zh-CN', zh], ['en', english], ['x-default', zh])
    }
    for (const [language, target] of expected) {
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
    if (work.includes(zh))
      assert.equal(matches(body, /data-drawing="([0-9])"/g).length, 3, path)
  }
  for (const tag of [...tags(body, 'a'), ...tags(body, 'img')]) {
    const link = attr(tag, tag.startsWith('<img') ? 'src' : 'href')
    if (!link || !link.startsWith('/')) continue
    const target = decodeURIComponent(new URL(link, origin).pathname)
    assert(
      !/^\/(en\/)?projects\/?$/.test(target),
      path + ' links to the retired index'
    )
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
for (const route of paths(...work, ...personal)) {
  const markup = html(route).split('<script>')[0]
  assert(
    !tags(markup, 'nav').some(
      tag =>
        attr(tag, 'class') === 'neighbors' ||
        /同一分组的相邻作品|Adjacent works in this group/.test(tag)
    ),
    route + ' still has the adjacent works bar'
  )
  const shelf = markup.match(
    /<nav class="collection-turns"[^>]*>(.*?)<\/nav>/
  )?.[1]
  if (route.endsWith('/touhou-m1-comedy-series')) assert(shelf, route)
  if (!shelf) continue
  const turns = tags(shelf, 'a')
  assert(turns.length > 0 && turns.length <= 2, route)
  for (const link of turns) {
    const target = new URL(attr(link, 'href'), origin)
    assert.equal(target.search, '?from=collection', route)
    assert.notEqual(target.pathname, route, route)
    assert.equal(target.pathname.startsWith('/en/'), route.startsWith('/en/'))
  }
}
for (const note of notes) {
  assert(!urls.has('/en' + note), note + ' English copy in sitemap')
  assert(!existsSync(pageFile('/en' + note)), note + ' English page rendered')
  const doc = html(note).split('<script>')[0]
  const ids = matches(doc, /data-section(?:="")? id="([^"]+)"/g)
  assert(ids.length, note + ' has no headings')
  assert.equal(new Set(ids).size, ids.length, note + ' duplicate heading')
  assert(doc.includes('class="note-body"'), note)
  assert(!doc.includes('class="languageKeys"'), note + ' translation switch')
  const meters = tags(doc, 'div').filter(
    tag => attr(tag, 'role') === 'progressbar'
  )
  assert.equal(meters.length, 1, note + ' reading progress')
  const meter = meters[0]
  assert.equal(attr(meter, 'aria-valuemin'), '0')
  assert.equal(attr(meter, 'aria-valuemax'), '100')
  assert.equal(attr(meter, 'aria-valuenow'), '0')
  assert.equal(attr(meter, 'aria-label'), '当前阅读进度')
  assert.deepEqual(
    matches(doc, /href="#(section-\d+)"/g),
    ids,
    note + ' contents'
  )
  for (const index of paths('/notes')) {
    assert(
      html(index).includes('href="' + note + '"'),
      index + ' omits ' + note
    )
  }
}

for (const prefix of ['', '/en']) {
  if (!notes.length) {
    const index = html(prefix + '/notes').split('<script>')[0]
    assert(index.includes(prefix ? 'No notes published yet.' : '暂无公开笔记。'))
    assert(!index.includes('class="index-entry"'))
    assert(!index.includes('class="sort-line"'))
    assert(!index.includes('class="folioShelves categories"'))
  }
  for (const route of ['/notes', '/library', '/papers']) {
    const doc = html(prefix + route)
    for (const part of ['paneHead bar', 'strips', 'index-foot'])
      assert(doc.includes('class="' + part + '"'), route + ' ' + part)
    assert(!doc.includes('class="archive-wrap"'))
    assert(
      !doc.includes('class="reading-progress"'),
      route + ' index includes a note meter'
    )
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
      archive.includes('href="' + project + '?from=archive"'),
      file + ' to overview'
    )
    assert(
      overview.includes('href="' + file + '?from=work"'),
      project + ' to archive'
    )
    if (path === '/library/1984-dust-jacket-design') {
      const panels = tags(archive, 'input').filter(
        tag => attr(tag, 'name') === 'folds-panel'
      )
      assert.equal(panels.length, 5, file + ' jacket panels')
      for (const panel of panels) {
        const detail = attr(panel, 'aria-describedby')
        assert(
          detail && archive.includes('id="' + detail + '"'),
          file + ' missing panel details'
        )
      }
    }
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
  const desk = home
    .split('<script>')[0]
    .replace(/<noscript[\s\S]*?<\/noscript>/g, '')
  const choices = matches(desk, /data-scene="([^"]+)"/g)
  const expected = new Set(['auto', ...schedule.flatMap(({ pool }) => pool)])
  assert.equal(choices.length, expected.size)
  assert.deepEqual(new Set(choices), expected)
  assert.equal(
    tags(desk, 'a').filter(a => attr(a, 'href') === prefix + '/library').length,
    1
  )
  assert(!/line_sequence_classified|madarazakura\.rar|\.glb\b/.test(home))
  // All works and files must be reachable even without the interactive filters.
  const library = html(prefix + '/library').split('<script>')[0]
  const fallback = library.match(
    /<nav class="text-index"[^>]*>(.*?)<\/nav>/
  )?.[1]
  assert(fallback, prefix + '/library missing the text index')
  const targets = tags(fallback, 'a')
    .map(a => attr(a, 'href'))
    .sort()
  assert.deepEqual(
    targets,
    [...work, ...personal, ...records].map(p => prefix + p).sort()
  )
  assert.deepEqual(
    tags(library, 'button')
      .map(button => attr(button, 'data-shelf'))
      .filter(Boolean),
    ['personal', 'work']
  )
  const cards = tags(library, 'a').filter(
    a => attr(a, 'class') === 'index-entry'
  )
  const fileLinks = tags(library, 'a').filter(
    a => attr(a, 'class') === 'catalog-file'
  )
  assert.equal(cards.length, Math.min(4, personal.length))
  for (const card of cards) {
    const url = new URL(attr(card, 'href'), origin)
    const id = url.pathname.split('/').pop()
    assert.equal(url.pathname, prefix + '/projects/' + id)
    assert.equal(url.searchParams.get('scope'), 'personal')
    assert.equal(url.searchParams.get('from'), 'library')
    assert.equal(
      fileLinks.some(
        link =>
          new URL(attr(link, 'href'), origin).pathname ===
          prefix + '/library/' + id
      ),
      records.includes('/library/' + id)
    )
  }
  assert(
    read(pageFile(prefix + '/library', 'rsc')).includes(
      '"image":"/studio/madarazakura.webp"'
    ),
    prefix + '/library missing the Madarazakura thumbnail'
  )
  for (const route of ['/projects/madarazakura', '/library/madarazakura']) {
    const page = html(prefix + route)
    const covers = tags(page, 'img').filter(
      tag => attr(tag, 'src') === '/studio/madarazakura.webp'
    )
    assert.equal(
      covers.length,
      1,
      prefix + route + ' static Madarazakura cover'
    )
    assert(
      !/swapPrint|alternateCraft|data-polar/.test(page),
      prefix + route + ' contains a retired cover control'
    )
    assert.equal(
      tags(page, 'svg').filter(tag => attr(tag, 'class') === 'sakuraPetals')
        .length,
      route === '/projects/madarazakura' ? 1 : 0,
      prefix + route + ' unexpected petal layer count'
    )
  }
  for (const [old, next, status] of [
    ['/projects', '/library', 308],
    ['/library/api-disruptor', '/library', 307],
    ['/library/codequeen', '/library/srpg', 308],
    ['/notes/project-queen-plan-phase', '/notes', 307],
    ...withdrawn.map(path => [path, '/notes', 307])
  ]) {
    const redirect = redirects.find(r => r.source === prefix + old)
    assert.equal(redirect?.destination, prefix + next, old)
    assert.equal(redirect.statusCode, status, old)
  }
}
const archived = [...publicFiles].some(file =>
  /api-disruptor|\bpix\b/i.test(file)
)
assert(!archived, 'Archived materials found in public/')
console.log(
  `Verified ${urls.size} public URLs, ${
    2 * (work.length + personal.length)
  } work pages, ${2 * records.length} archive pages, ${
    notes.length
  } Chinese notes, ${withdrawn.length} saved drafts, ${2 * (4 + withdrawn.length)} configured redirects, 250 boot frames and a 1 s full turn.`
)
console.log(
  'Verified the standalone CV (5 + 3 + 2), ' +
    chunks.size +
    ' public JS bundles and ' +
    assets.size +
    ' linked assets.'
)
