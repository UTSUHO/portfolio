// One clock for the grid, the rotating arms and the final handoff, in ms.
export const QUICK_DURATION = 1000
export const GRID_OPEN = 150
export const REVEAL_AT = 490
export const DOCK_START = 720
export const DOCK_END = 912
const deg = Math.PI / 180

// Compute the phase from elapsed time so a dropped frame never slows the dial.
export function swingAngle(ms) {
  const turn = Math.min(1, Math.max(0, ms / QUICK_DURATION))
  return (56 + 360 * turn) * deg
}

// Match the reel's centre and crank length. A rigid fan keeps the same nine
// links throughout the stroke, so no tip disappears between adjacent frames.
export function branchAt(angle) {
  const point = (r, a) => [0.5 + r * Math.cos(a), r * Math.sin(a)]
  const points = [point(0.6, angle)]
  for (let k = -4; k <= 4; k++) points.push(point(1, angle + k * 13 * deg))
  return points
}
