import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // Plain HTML/CSS/JS in out/, served by Cloudflare Pages.
  output: "export",
  // No Next.js image server in a static export.
  images: { unoptimized: true },
  // Don't write AGENTS.md on `next dev`: neither its rules nor its upgrade reminders.
  agentRules: false,
  experimental: { agentUpgrade: false },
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
