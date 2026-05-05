/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['images.dog.ceo', 'images.unsplash.com', 'res.cloudinary.com'],
  },
}

module.exports = nextConfig
