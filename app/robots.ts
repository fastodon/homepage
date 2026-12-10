import type { MetadataRoute } from "next"
import { siteUrl } from "@/lib/config"

// Written to robots.txt at build time (a static export has no server to answer it).
export const dynamic = "force-static"

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${siteUrl}/sitemap.xml` }
}
