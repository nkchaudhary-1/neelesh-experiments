import type { NextConfig } from 'next'

const config: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [75],
  },
  async rewrites() {
    // The workshop deck is a standalone page in public/, served at a clean URL.
    return [
      { source: '/demos/ai-playground-deck', destination: '/demos/ai-playground-deck/index.html' },
    ]
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ]
  },
}

export default config
