// The same line selects the current heading and starts the progress ruler.
// At the other end the last line must fit inside the viewport, above its edge.
// Tags, related reading and site navigation never enter the measurement.
export const readingLine = height => height * 0.28

export function readingPercent(top, height, viewport) {
  const passed = readingLine(viewport) - top
  if (passed <= 0) return 0
  const remaining = top + height - (viewport - 24)
  if (remaining <= 0) return 100
  return Math.floor((100 * passed) / (passed + remaining))
}
