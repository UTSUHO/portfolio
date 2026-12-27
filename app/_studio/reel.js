// Shared by the canvas projector and the offline frame verifier. Keep this
// module independent of the DOM so the same geometry can be tested in Node.
const { sin, cos } = Math
const directions = Array.from({ length: 6 }, (_, j) => [
  cos((j * Math.PI) / 3),
  sin((j * Math.PI) / 3)
])
function hexagon(path, x, y, r) {
  path.moveTo(x + r, y)
  for (let k = 1; k < 6; k++)
    path.lineTo(x + directions[k][0] * r, y + directions[k][1] * r)
  path.closePath()
}

export function drawFixedRings(fixedNodes) {
  for (let k = 0; k < 36; k++)
    hexagon(fixedNodes, cos((k * Math.PI) / 18), sin((k * Math.PI) / 18), 0.09)
}

export function decodeReel(bytes) {
  const reels = []
  const view = new DataView(bytes)
  let cursor = 0
  const number = () => {
    const value = (view.getUint16(cursor) - 32768) / 20000
    cursor += 2
    return value
  }
  while (cursor < view.byteLength) {
    const count = view.getUint8(cursor++)
    if (count < 2) throw new Error('Empty frame')
    reels.push(Array.from({ length: count }, () => [number(), number()]))
  }
  if (reels.length !== 250) throw new Error('Invalid sequence')
  return reels
}

export function drawFrame(data, { links, hubs, outer, inside }) {
  const seen = []
  for (const [c, s] of directions) {
    const a = data[0][0] * c - data[0][1] * s,
      b = data[0][0] * s + data[0][1] * c
    hexagon(hubs, a, b, 0.05)
    for (let k = 1; k < data.length; k++) {
      const [u, v] = data[k],
        x = u * c - v * s,
        y = u * s + v * c
      links.moveTo(a, b)
      links.lineTo(x, y)
      if (
        seen.some(
          p => Math.abs(p[0] - x) < 0.0001 && Math.abs(p[1] - y) < 0.0001
        )
      )
        continue
      seen.push([x, y])
      hexagon(x * x + y * y < 0.5625 ? inside : outer, x, y, 0.05)
    }
  }
}
