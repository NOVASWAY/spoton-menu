/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  poweredByHeader: false,
  images: {
    // Serve right-sized AVIF/WebP from the built-in optimizer instead of the
    // full 1344px source files.
    formats: ['image/avif', 'image/webp'],
    qualities: [70, 75],
    deviceSizes: [420, 640, 828, 1080, 1440, 1920],
    imageSizes: [64, 128, 256, 384],
    minimumCacheTTL: 2678400,
  },
  async headers() {
    return [
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=2678400, stale-while-revalidate=86400',
          },
        ],
      },
    ]
  },
}

export default nextConfig
