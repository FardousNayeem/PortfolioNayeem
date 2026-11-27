import type { NextConfig } from "next";

// Fully static export: every page is prerendered to HTML at build time (out/).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
  // Do not generate AGENTS.md (notes for AI coding tools) in the project root.
  agentRules: false,
  // Bootstrap 5.3's SCSS still uses @import and global functions; hide its warnings.
  sassOptions: {
    quietDeps: true,
    silenceDeprecations: ["import", "global-builtin", "color-functions", "if-function"],
  },
};

export default nextConfig;
