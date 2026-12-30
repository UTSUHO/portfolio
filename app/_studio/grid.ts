import type { Rect, Scene, Slot } from './scenes'

// The workshop painter works at two design units per pixel. Round both
// edges against the room origin so neighbouring parts share a boundary.
export const grid = { width: 836, height: 471 }
const scaleX = grid.width / 1672
const scaleY = grid.height / 941

export function pixelBox([x, y, w, h]: Rect) {
  const left = Math.round(x * scaleX)
  const top = Math.round(y * scaleY)
  const width = Math.round((x + w) * scaleX) - left
  const height = Math.round((y + h) * scaleY) - top
  return {
    width,
    height,
    style: {
      left: (100 * left) / grid.width + '%',
      top: (100 * top) / grid.height + '%',
      width: (100 * width) / grid.width + '%',
      height: (100 * height) / grid.height + '%'
    }
  }
}

export type Plates = Partial<Record<Slot, HTMLImageElement>>

// Average neighbouring source texels once, then recover small high-contrast
// features like a single CRT wire. Never filter across a transparent edge.
// This runs on scene changes only, outside the animation loop.
export function sample(canvas: HTMLCanvasElement, source: CanvasImageSource) {
  const { width, height } = canvas
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) return
  ctx.clearRect(0, 0, width, height)
  ctx.drawImage(source, 0, 0, width, height)
  const frame = ctx.getImageData(0, 0, width, height)
  const out = frame.data
  const raw = out.slice()
  const stride = width * 4
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const k = y * stride + x * 4
      const alpha = k + 3
      if (
        raw[alpha] !== 255 ||
        raw[alpha - 4] !== 255 ||
        raw[alpha + 4] !== 255 ||
        raw[alpha - stride] !== 255 ||
        raw[alpha + stride] !== 255
      )
        continue
      for (let p = k; p < k + 3; p++) {
        const delta =
          4 * raw[p] -
          raw[p - 4] -
          raw[p + 4] -
          raw[p - stride] -
          raw[p + stride]
        out[p] = raw[p] + Math.min(20, Math.max(-20, delta * 0.135))
      }
    }
  }
  ctx.putImageData(frame, 0, 0)
}

// Merge complementary masks at their original resolution before sampling.
// Sampling the two halves of a window edge separately leaves hairline gaps.
export function paintInterior(
  canvas: HTMLCanvasElement,
  parts: Scene,
  plates: Plates
) {
  const surface = document.createElement('canvas')
  surface.width = 1672
  surface.height = 941
  const ctx = surface.getContext('2d')
  if (!ctx) return
  for (const slot of ['room', 'frame', 'desk'] as const) {
    const img = plates[slot]
    if (!img) continue
    const {
      rect: [x, y, w, h],
      filter
    } = parts[slot]
    ctx.filter = filter ?? 'none'
    ctx.drawImage(img, x, y, w, h)
  }
  sample(canvas, surface)
}
