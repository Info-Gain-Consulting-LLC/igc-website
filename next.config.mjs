import { withNextVideo } from "next-video/process";
/** @type {import('next').NextConfig} */
const nextConfig = {
    outputFileTracingIncludes: {
      }
};

export default withNextVideo(nextConfig);