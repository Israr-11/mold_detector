import type { NextConfig } from "next";
import withPWA from 'next-pwa';

const pwaConfig = withPWA({
  dest: 'public',
  register: true,
  skipWaiting: true,
  disable: false, // ✅ Enable PWA in dev mode for testing
  // disable: process.env.NODE_ENV === 'development' // Use this in production
});

const nextConfig: NextConfig = {
  reactStrictMode: true,
  swcMinify: true,
};

export default pwaConfig(nextConfig);