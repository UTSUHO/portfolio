import sharp from 'sharp'

// Allow up to 3% bleed for a centered crop on a 2560px desktop.
// Never upsample a small input to meet the native pixel budget.
export function checkVista(file, { width, height }, w, h) {
  const scale = (2560 * 0.97) / 1672
  if (width < Math.ceil(w * scale) || height < Math.ceil(h * scale)) {
    throw Error(
      file +
        ' needs a higher resolution panorama. Expected at least ' +
        Math.ceil(w * scale) +
        '×' +
        Math.ceil(h * scale) +
        ', got ' +
        width +
        '×' +
        height
    )
  }
  if (Math.abs(width - (height * w) / h) > 2)
    throw Error('Panorama does not match the window aspect ratio: ' + file)
}

// Crop once in source pixels. The window frame supplies the aperture.
export async function saveVista(input, output, w, h) {
  const image = sharp(input)
  const meta = await image.metadata()
  const width = Math.min(meta.width, Math.round((meta.height * w) / h))
  const height = Math.min(meta.height, Math.round((meta.width * h) / w))
  checkVista(input, { width, height }, w, h)
  return image
    .extract({
      left: Math.floor((meta.width - width) / 2),
      top: Math.floor((meta.height - height) / 2),
      width,
      height
    })
    .webp({ quality: 95, smartSubsample: true, effort: 5 })
    .toFile(output)
}
