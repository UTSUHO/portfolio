// Use the space the body occupies. A tablet can show the first heading above
// the reading line even before the first scroll. In that case start at zero.
export function readingPosition(
  { top, height },
  viewport,
  scroll,
  offsets,
  target = -1
) {
  const line = viewport * 0.28
  const passed = Math.min(scroll, line - top)
  const remaining = top + height - (viewport - 24)
  const percent =
    passed <= 0
      ? 0
      : remaining <= 0
      ? 100
      : Math.floor((100 * passed) / (passed + remaining))

  // Respect a chapter selected from the contents when several headings fit on
  // the last screen. Otherwise the final readout belongs to the last section.
  let section = offsets.length - 1
  if (
    target >= 0 &&
    offsets[target] + top >= -1 &&
    offsets[target] + top <= line
  ) {
    section = target
  } else if (percent < 100) {
    while (section >= 0 && offsets[section] + top > line) section--
  }
  return { percent, section }
}
