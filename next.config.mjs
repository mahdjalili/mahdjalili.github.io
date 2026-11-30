/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    viewTransition: true
  }
  // No redirects needed anymore as we're using the new routing structure
};

export default nextConfig;
