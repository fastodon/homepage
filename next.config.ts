import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // Plain HTML/CSS/JS in out/, served by Cloudflare Pages.
  output: "export",
  // No Next.js image server in a static export.
  images: { unoptimized: true },
  // Don't write AGENTS.md on `next dev`.
  agentRules: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
}

export default nextConfig
