/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keeps image handling crisp and simple (qualities listed for Next.js 16 compatibility)
  images: {
    unoptimized: true,
    qualities: [75, 90],
  },
};

export default nextConfig;
