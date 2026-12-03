import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  experimental: { globalNotFound: true },
  async headers() {
    return ["/cv/roy-quillca-de.pdf", "/en/resume/roy-quillca-de.pdf"].map(source => (
      {
        source,
        headers: [
          { key: "Content-Disposition", value: 'inline; filename="CV-roy-quillca-de.pdf"' },
          { key: "X-Robots-Tag", value: "noindex" },
        ],
      }
    ));
  },
};

export default nextConfig;
