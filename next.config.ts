/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/bszjegyzet-v2',
        destination: 'http://localhost:5000',
      },
      {
        source: '/bszjegyzet-v2/:path*',
        destination: 'http://localhost:5000/:path*', 
      },
    ];
  },
};

module.exports = nextConfig;