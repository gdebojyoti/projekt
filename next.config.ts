
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/",
          has: [
            {
              type: "host",
              value: "agent-monitor.debojyotighosh.com",
            },
          ],
          destination: "/agent-monitor",
        },
        {
          source: "/:path*",
          has: [
            {
              type: "host",
              value: "agent-monitor.debojyotighosh.com",
            },
          ],
          destination: "/agent-monitor/:path*",
        },
      ],
    };
  },
};

export default nextConfig;
