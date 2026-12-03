import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  experimental: { globalNotFound: true },
  async headers() {
    return [
      {
        source: "/cv/roy-quillca-de.pdf",
        headers: [
          { key: "Content-Disposition", value: 'attachment; filename="CV-roy-quillca-de.pdf"' },
          { key: "X-Robots-Tag", value: "noindex" },
        ],
      },
    ];
  },
};

export default nextConfig;
