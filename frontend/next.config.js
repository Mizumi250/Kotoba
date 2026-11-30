
/** @type {import('next').NextConfig} */
const backendUrl = (
  process.env.BACKEND_URL || 'http://127.0.0.1:8001'
).replace(/\/$/, '')

const nextConfig = {
  experimental: { forceSwcTransforms: false },
  async rewrites() {
    return [
      {
        source: '/storage/:path*',
        destination: `${backendUrl}/storage/:path*`,
      },
      {
        source: '/api/:path*',
        destination: `${backendUrl}/api/:path*`,
      },
    ]
  },
}

export default nextConfig
