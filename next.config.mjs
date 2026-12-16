/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [],
    unoptimized: true,
  },
  // Transpile three.js packages
  transpilePackages: ['three', '@react-three/fiber', '@react-three/drei'],
  experimental: {
    outputFileTracingExcludes: {
      '*': ['public/images/products/**'],
    },
  },
};

export default nextConfig;
