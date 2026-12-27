// Build the lightweight sixfold animation from the original Geometry Nodes
// export. The large JSON stays out of the client dependency graph.
import { readFileSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { decodeReel, drawFixedRings, drawFrame } from '../app/_studio/reel.js'

const source = JSON.parse(
  readFileSync('public/data/line_sequence_classified.json', 'utf8')
)
const destination = 'public/studio/boot.bin'
const bytes = []
let connections = 0,
  maxError = 0
assert.equal(source.frames.length, 250)

for (const frame of source.frames) {
  const { vertices, edges, edge_groups: groups } = frame
  // Each of the 36 fixed hexagons has six edges. projection.js generates
  // those analytically, along with the small hexagons around the endpoints.
  assert.equal(groups.outer_large_node_ring.length, 36 * 6)
  const spokes = groups.hub_spokes.map(id => edges[id])
  const hub = spokes[0][0]
  const branch = [
    hub,
    ...spokes.filter(([from]) => from === hub).map(([, to]) => to)
  ]
  assert.equal((branch.length - 1) * 6, spokes.length)
  assert(branch.length < 256)
  bytes.push(branch.length)
  // One unsigned count, then big-endian 16-bit coordinates biased by 32768.
  branch.forEach(id =>
    vertices[id].slice(0, 2).forEach(value => {
      const scaled = Math.round(value * 20000)
      assert(scaled >= -32768 && scaled < 32768)
      const word = scaled + 32768
      bytes.push(word >> 8, word & 255)
    })
  )

  connections += spokes.length
}

// Feed the browser drawing functions a path recorder, then compare the
// resulting segments against the export. Vertex IDs can vary across frames.
const reel = Buffer.from(bytes)
const frames = decodeReel(Uint8Array.from(reel).buffer)
let lines = 0
for (const [n, points] of frames.entries()) {
  const { vertices, edges } = source.frames[n]
  // Index by x, checking adjacent buckets to allow for quantization.
  const buckets = new Map()
  const key = x => Math.floor(x * 1000)
  for (const [i, j] of edges) {
    const [x, y] = vertices[i],
      [u, v] = vertices[j]
    const bucket = key(x)
    if (!buckets.has(bucket)) buckets.set(bucket, [])
    buckets.get(bucket).push([x, y, u, v])
  }
  let start, prev
  const path = {
    moveTo(x, y) {
      start = prev = [x, y]
    },
    lineTo(x, y) {
      const [sx, sy] = prev
      const k = key(sx)
      for (const index of [k, k - 1, k + 1]) {
        const group = buckets.get(index)
        if (!group) continue
        const match = group.findIndex(([a, b, c, d]) => {
          const delta = Math.max(
            Math.abs(sx - a),
            Math.abs(sy - b),
            Math.abs(x - c),
            Math.abs(y - d)
          )
          if (delta > 0.00005) return false
          maxError = Math.max(maxError, delta)
          return true
        })
        if (match === -1) continue
        group.splice(match, 1)
        prev = [x, y]
        lines++
        return
      }
      assert.fail('Unexpected edge in frame ' + (n + 1))
    },
    closePath() {
      this.lineTo(...start)
    }
  }
  drawFixedRings(path)
  drawFrame(points, { links: path, hubs: path, outer: path, inside: path })
  assert(
    [...buckets.values()].every(group => !group.length),
    'Missing edge in frame ' + (n + 1)
  )
}
if (process.argv.includes('--write')) writeFileSync(destination, reel)
assert(
  reel.equals(readFileSync(destination)),
  'Stale frame data. Run yarn pack:boot and verify the preview.'
)
console.log(
  'Checked ' +
    lines +
    ' edges including ' +
    connections +
    ' animated spokes. Max coordinate error ' +
    maxError.toFixed(7) +
    '. ' +
    reel.length +
    ' bytes.'
)
