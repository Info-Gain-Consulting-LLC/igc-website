/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    qualities: [75, 100],
  },
  outputFileTracingIncludes: {
  },
  async redirects() {
    return [
      {
        source: '/solutions/clearingandforwardingsolution',
        destination: '/solutions/cargoforward360',
        permanent: true,
      },
      {
        source: '/solutions/legalmanagementsolution',
        destination: '/solutions/lawpro360',
        permanent: true,
      },
      {
        source: '/solutions/cargowise360',
        destination: '/solutions/cargoforward360',
        permanent: true,
      },
      {
        source: '/solutions/clearingandforwardingsolution/:path*',
        destination: '/solutions/cargoforward360/:path*',
        permanent: true,
      },
    ]
  },
};

export default nextConfig;