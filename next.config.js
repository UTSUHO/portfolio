/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  turbopack: { root: process.cwd() },
  devIndicators: false,
  experimental: {
    globalNotFound: true,
    // Keep debug data with the document. During history traversal Chrome can
    // restore dev HTML after its per-request debug WebSocket has gone away.
    reactDebugChannel: false
  },
  async redirects() {
    const changes = [
      ['/library/api-disruptor', '/projects', false],
      ['/library/codequeen', '/library/srpg', true],
      ['/notes/project-queen-plan-phase', '/notes/srpg-devlog', true]
    ]
    return ['', '/en'].flatMap(prefix =>
      changes.map(([source, destination, permanent]) => ({
        source: prefix + source,
        destination: prefix + destination,
        permanent
      }))
    )
  },
  images: {
    unoptimized: true
  }
}

export default nextConfig
