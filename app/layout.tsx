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

/**
 * On desktop, when the page is a little taller than the screen, crop the extra off the top
 * instead of scrolling: the view you'd get scrolled to the bottom. It stops short of the header
 * logo; past that the page scrolls as usual. Runs before the first paint, then again once the
 * font has loaded and on every resize. Phones are left alone, as their toolbars change the height.
 */
const cropTop = `(() => {
  const style = document.head.appendChild(document.createElement("style"))
  const fit = () => {
    style.textContent = ""
    const page = document.documentElement
    const over = page.scrollHeight - page.clientHeight
    const room = document.querySelector("header svg").getBoundingClientRect().top + scrollY
    const desktop = matchMedia("(min-width: 48rem)").matches
    if (desktop && over > 0 && over <= room) style.textContent = "body{margin-top:-" + over + "px}"
  }
  fit()
  document.fonts.ready.then(fit)
  addEventListener("resize", fit)
})()`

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
        <script dangerouslySetInnerHTML={{ __html: cropTop }} />
      </body>
    </html>
  )
}
