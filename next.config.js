/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['images.unsplash.com', 'scontent.cdninstagram.com'], // Contoh untuk media eksternal
  },
  experimental: {
    // Bisa ditambahkan jika ada fitur eksperimental yang dibutuhkan
  },
};

module.exports = nextConfig;
