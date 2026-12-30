export function createTools(c) {
  const turn = Math.PI * 2
  function line(points, col, size = 2) {
    c.beginPath()
    c.moveTo(...points[0])
    for (let i = 1; i < points.length; i++) c.lineTo(...points[i])
    c.lineWidth = size
    c.strokeStyle = col
    c.stroke()
  }
  function ring(x, y, rx, ry, color, weight = 2, start = 0, end = turn) {
    c.beginPath()
    c.ellipse(x, y, rx, ry, 0, start, end)
    c.lineWidth = weight
    c.strokeStyle = color
    c.stroke()
  }
  function gleam(x, y, w, col) {
    c.fillStyle = col
    c.fillRect(Math.round(x - w), Math.round(y - 1), w * 2, 3)
    c.fillRect(Math.round(x - 1), Math.round(y - w), 3, w * 2)
    if (w > 5) c.fillRect(x - 2, y - 2, 5, 5)
  }
  function halo(x, y, r, col) {
    const g = c.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, col)
    g.addColorStop(1, col.slice(0, 7) + '00')
    c.fillStyle = g
    c.fillRect(x - r, y - r, 2 * r, 2 * r)
  }
  return { line, ring, gleam, halo }
}
