import { withNextVideo } from "next-video/process";
/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingIncludes: {
  },
  async redirects() {
    return [
      {
        source: '/solutions/clearingandforwardingsolution',
        destination: '/solutions/cargoforward360',
        permanent: true, // 301 redirect for SEO
      },
      {
        source: '/solutions/legalmanagementsolution',
        destination: '/solutions/lawpro360',
        permanent: true, // 301 redirect for SEO
      },
      {
        source: '/solutions/cargowise360',
        destination: '/solutions/cargoforward360',
        permanent: true, // 301 redirect for SEO
      },
      {
        source: '/solutions/clearingandforwardingsolution/:path*',
        destination: '/solutions/cargoforward360/:path*',
        permanent: true,
      },
    ]
  },
};

export default withNextVideo(nextConfig);