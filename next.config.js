/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: '/split-expenses-calculator',
        destination: '/split-expenses',
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
