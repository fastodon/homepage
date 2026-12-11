import { ButtonLink } from "@/components/button"
import { DownloadMenu } from "@/components/download-menu"
import { SiteHeader } from "@/components/header"
import { FastodonSymbol } from "@/components/logo"
import { ReleaseProvider } from "@/components/release-context"
import { demoUrl, docsUrl, github, siteUrl } from "@/lib/config"
import { fetchLatestRelease, type ReleaseState } from "@/lib/release"
import type { Metadata } from "next"

export const metadata: Metadata = { alternates: { canonical: "/" } }

/**
 * Structured data for search engines: the site (whose name Google shows in results) and the
 * software. The version is left out until there is a release.
 */
const jsonLd = (release: ReleaseState) => ({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${siteUrl}/#website`, name: "Fastodon", url: `${siteUrl}/` },
    {
      "@type": "SoftwareApplication",
      name: "Fastodon",
      description: "Mastodon, fully rewritten in Rust. One binary, runs your server anywhere.",
      url: `${siteUrl}/`,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Linux, macOS, Windows",
      softwareVersion: release.kind === "release" ? release.release.version : undefined,
      downloadUrl: `${siteUrl}/#download`,
      license: "https://www.gnu.org/licenses/agpl-3.0.html",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      sameAs: [github.url],
    },
  ],
})

/** Two buttons that wrap together, so the row breaks 2 + 2, never 3 + 1. */
const pair = "flex flex-wrap justify-center gap-3 sm:gap-4"

export default async function Home() {
  // Asked once at build time so the menu has content without JavaScript; the browser asks again on load.
  const release = await fetchLatestRelease()

  return (
    <>
      <script
        type="application/ld+json"
        // Escaping "<" keeps the JSON from closing the script tag early.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(release)).replace(/</g, "\\u003c") }}
      />
      <SiteHeader />

      {/* Fills the screen between header and footer, so the page is one screen tall. */}
      <section className="relative flex flex-1 items-center">
        <div className="container-site relative flex w-full flex-col items-center pt-28 pb-10 text-center md:pt-32 md:pb-28">
          <FastodonSymbol className="h-20 w-auto md:h-32" />
          {/* Two lines, broken after "fully"; phones wrap there on their own. The space before the
              break keeps the words apart where it's hidden. */}
          <h1 className="mt-8 text-h4 md:mt-10 font-extrabold text-balance md:text-h3">
            Mastodon, fully <br className="hidden sm:inline" />
            rewritten in Rust.
          </h1>
          <p className="mt-4 max-w-2xl text-b1 font-semibold tracking-[0.01em]">One binary, runs your server anywhere.</p>
          {/* The download menu centres itself on this row. */}
          <div id="download" className="relative mt-8 flex md:mt-10 scroll-mt-32 flex-wrap justify-center gap-3 sm:gap-4">
            <div className={pair}>
              <ReleaseProvider initial={release}>
                <DownloadMenu />
              </ReleaseProvider>
              <ButtonLink href={docsUrl} variant="secondary">
                Documentation
              </ButtonLink>
            </div>
            <div className={pair}>
              <ButtonLink href={demoUrl} variant="secondary">
                Demo
              </ButtonLink>
              <ButtonLink href={github.url} variant="secondary">
                Source
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
