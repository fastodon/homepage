import type { MetadataRoute } from "next"
import { siteUrl } from "@/lib/config"

// Written to sitemap.xml at build time. The site is one page; the docs have their own domain.
export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${siteUrl}/`, lastModified: new Date(), changeFrequency: "weekly", priority: 1 }]
}
