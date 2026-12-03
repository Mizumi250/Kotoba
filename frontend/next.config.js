// Where the backend runs. Set BACKEND_URL as an environment variable or in .env.local (development) /
// .env.production (production). Next.js loads those files before it reads this file.
// The rewrites below are fixed when you run "next build", so set BACKEND_URL BEFORE you build.
const BACKEND_URL = (process.env.BACKEND_URL || 'http://127.0.0.1:8001').trim().replace(/\/+$/, '')

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: { forceSwcTransforms: false },
  async rewrites() {
    return [
      { source: '/storage/:path*', destination: `${BACKEND_URL}/storage/:path*` },
      { source: '/api/:path*',     destination: `${BACKEND_URL}/api/:path*` },
    ]
  },
}
export default nextConfig
