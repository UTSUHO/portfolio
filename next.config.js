import { withdrawnNotes } from './lib/data/withdrawn-notes.js'

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ['127.0.0.1'],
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
      ['/projects', '/library', true],
      ['/library/api-disruptor', '/library', false],
      ['/library/codequeen', '/library/srpg', true],
      ['/notes/project-queen-plan-phase', '/notes', false],
      ...withdrawnNotes.map(slug => ['/notes/' + slug, '/notes', false])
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
