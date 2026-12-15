import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async rewrites() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'agent-monitor.debojyotighosh.com',
          },
        ],
        destination: '/agent-monitor/:path*',
      },
    ];
  },
};

export default nextConfig;
