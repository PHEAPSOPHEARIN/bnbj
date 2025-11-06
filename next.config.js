/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  // Disable automatic route generation from `src/pages` to avoid conflicts with the app/ router
  useFileSystemPublicRoutes: false,
};

module.exports = nextConfig;
