/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/**', // Cho phép tất cả các đường dẫn trên domain này
      },
    ],
  },
};

module.exports = nextConfig;