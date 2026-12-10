import type { Metadata, Viewport } from "next"
import { Manrope } from "next/font/google"
import { Glow, Starfield } from "@/components/backdrop"
import { SiteFooter } from "@/components/footer"
import { BrandDefs } from "@/components/logo"
import { siteUrl } from "@/lib/config"
import "./globals.css"

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" })

const title = "Fastodon: Mastodon, fully rewritten in Rust"
const description = "The Mastodon server, fully rebuilt in Rust. One binary, runs anywhere. Free and open source."

// The share image comes from opengraph-image.png beside this file; X falls back to the Open Graph tags.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s · Fastodon" },
  description,
  applicationName: "Fastodon",
  category: "technology",
  openGraph: { siteName: "Fastodon", type: "website", locale: "en", url: "/", title, description },
  twitter: { card: "summary_large_image" },
}

export const viewport: Viewport = { themeColor: "#1d0023" }

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={manrope.variable}>
      <body className="relative flex min-h-dvh flex-col bg-nightshade-900 text-white">
        <BrandDefs />
        {/* One dark backdrop for the whole page, footer included. */}
        <Glow />
        <Starfield />
        {/* Dims the glow and stars a little so the text reads clearly. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-nightshade-900/25" />
        {children}
        <SiteFooter />
      </body>
    </html>
  )
}
