/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  // Disable the Next.js Dev Tools indicator (the "N" bubble) in development
  devIndicators: false,
  images: {
    // Use Next.js Image Optimization for better performance
    unoptimized: false,
    formats: ["image/avif", "image/webp"],
  },
}

export default nextConfig
