// next.config.ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    dirs: ['src'],
  },
  allowedDevOrigins: ['192.168.1.7', 'localhost'],
};

export default nextConfig;
