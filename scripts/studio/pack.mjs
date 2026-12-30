// Offline art import. No source plates or image processing required by Next.js.
import { mkdir, writeFile } from 'node:fs/promises'
import sharp from 'sharp'
import cyber from './cyber.mjs'
import earth from './earth.mjs'
import habitat from './habitat.mjs'
import magic from './magic.mjs'
import valhalla from './valhalla.mjs'
import { saveVista } from './vista.mjs'

const [theme, furnished, empty, exterior] = process.argv.slice(2)
const themes = { earth, habitat, cyber, magic, valhalla }
if (!Object.hasOwn(themes, theme) || !empty || !furnished)
  throw Error(
    'Usage: node scripts/studio/pack.mjs <theme> <room> <empty-room> [vista]'
  )
const paths = themes[theme]

const width = 1672,
  height = 941
const raw = { width, height, channels: 4 }
const folder = 'public/studio/scenes/' + theme
await mkdir(folder, { recursive: true })
const rects = {}
async function pixels(file) {
  const image = sharp(file)
  const meta = await image.metadata()
  // A one-column bleed difference on the empty plate must not rescale
  // every window edge and carved detail on the desk.
  if (file === empty && meta.width === width - 1 && meta.height === height)
    return image
      .extend({ right: 1, extendWith: 'copy' })
      .ensureAlpha()
      .raw()
      .toBuffer()
  if (meta.width !== width || meta.height !== height)
    throw Error('Expected a 1672×941 plate: ' + file)
  return image.ensureAlpha().raw().toBuffer()
}
async function mask(d) {
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="1672" height="941">' +
    '<path d="' +
    d +
    '" fill-rule="evenodd"/></svg>'
  return sharp(Buffer.from(svg)).extractChannel('alpha').raw().toBuffer()
}

const art = await pixels(furnished)
const base = await pixels(empty)
const glass = await mask(paths.vista)
const surround = await mask(paths.frame)
const table = await mask(paths.desk)

// The greenhouse vines, leaves and cut flowers belong to the window, not
// to the sunset. Keep those parts of the existing matte, excluding its
// original lamp and monitor silhouettes (each has its own layer now).
if (theme === 'earth') {
  const matte = await sharp('public/studio/window.png')
    .extractChannel('alpha')
    .raw()
    .toBuffer()
  for (let i = 0; i < matte.length; i++) {
    if (!glass[i] || matte[i] >= 128) continue
    const x = i % width,
      y = Math.floor(i / width)
    const leaves =
      y < 320 || (x < 1270 && y < 339) || (x >= 475 && x < 620 && y > 405)
    const flowers = x > 1065 && x < 1230 && y > 421
    if (!leaves && !flowers) continue
    // The old flower mask also includes dark factory windows. Only
    // transfer the warmer petals and stems in this part of the plate.
    const j = i * 4
    if (flowers && art[j] < art[j + 2] && y < 485) continue
    glass[i] = 0
    art.copy(base, j, j, j + 3)
  }
}

async function save(key, plate, alpha) {
  const rgba = Buffer.from(plate)
  let left = width,
    top = height,
    right = -1,
    bottom = -1
  for (let i = 0; i < width * height; i++) {
    const a = alpha(i)
    rgba[4 * i + 3] = a
    if (!a) continue
    const x = i % width,
      y = Math.floor(i / width)
    left = Math.min(left, x)
    top = Math.min(top, y)
    right = Math.max(right, x)
    bottom = Math.max(bottom, y)
  }
  const cut = { left, top, width: right - left + 1, height: bottom - top + 1 }
  rects[key] = [left, top, cut.width, cut.height]
  const target = folder + '/' + key + '.webp'
  if (key === 'vista') {
    // Repacking a foreground without a new panorama preserves the HD file.
    if (exterior) await saveVista(exterior, target, cut.width, cut.height)
    return
  }
  await sharp(rgba, { raw })
    .extract(cut)
    .webp({ lossless: true, effort: 5 })
    .toFile(target)
}

// Use an empty plate even where the foreground is opaque. Replacing a prop
// with a smaller or perforated one must expose the room behind it.
await save('vista', base, i => (glass[i] ? 255 : 0))
await save('room', base, i =>
  surround[i] === 255 || glass[i] || table[i] === 255 ? 0 : 255
)
await save('frame', base, i => (surround[i] && glass[i] !== 255 ? 255 : 0))
await save('desk', base, i => (table[i] ? 255 : 0))
for (const [key, d] of Object.entries(paths)) {
  if (['vista', 'frame', 'desk'].includes(key)) continue
  const shape = await mask(d)
  await save(key, art, i => shape[i])
}
await mkdir('app/_studio/geometry', { recursive: true })
await writeFile(
  'app/_studio/geometry/' + theme + '.json',
  JSON.stringify(rects, null, 2) + '\n'
)
console.log(theme, rects)
