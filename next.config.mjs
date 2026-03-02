/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['lh3.googleusercontent.com', 'res.cloudinary.com'],
  },
  env: {
    NEXT_API_BASE_URL: process.env.NEXT_API_BASE_URL || 'http://localhost:3000/api',
  },
};

export default nextConfig;
