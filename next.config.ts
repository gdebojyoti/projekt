import type { NextConfig } from "next";

const agentMonitorHost = [
  {
    type: "host" as const,
    value: "agent-monitor.debojyotighosh.com",
  },
];

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/",
          has: agentMonitorHost,
          destination: "/agent-monitor",
        },
        {
          source:
            "/:path((?!agent-monitor(?:/|$)|api(?:/|$)|_next(?:/|$)|.*\\.[^/]+$).*)+",
          has: agentMonitorHost,
          destination: "/agent-monitor/:path+",
        },
      ],
    };
  },
};

export default nextConfig;
