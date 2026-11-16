/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/training-platform',
        destination: '/platform',
        permanent: true,
      },
      {
        source: '/adults',
        destination: '/chess-classes-for-adults',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
