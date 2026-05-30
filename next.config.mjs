/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // three.js ships untranspiled ESM examples; let Next compile them.
  transpilePackages: ["three"],
  experimental: {
    // Needed later for FFmpeg WASM / Remotion worker headers.
    optimizePackageImports: ["framer-motion", "gsap"],
  },
};

export default nextConfig;
