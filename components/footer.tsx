import Link from "next/link"
import { Starfield, Wave } from "./backdrop"
import { FastodonSymbol } from "./logo"

// The page is built ahead of time, so this is the year of the build.
const year = new Date().getFullYear()

/** One row: logo and copyright, then the trademark notice. */
export function SiteFooter() {
  return (
    <footer className="relative mt-auto">
      {/* Pulled up over the page above, so the wave takes the place of the footer's top
          padding and the page is no longer than without it. */}
      <Wave className="pointer-events-none relative -mt-6 -mb-px md:-mt-12" />
      <div className="relative overflow-hidden bg-nightshade-900 text-white">
        <Starfield seed={42} count={40} className="opacity-60" />
        <div className="container-site relative flex flex-col items-center gap-2 pb-5 text-center text-b3 font-semibold text-white/70 md:flex-row md:justify-between md:text-right">
          {/* shrink-0: when the row is tight, the notice wraps and the copyright stays on one line. */}
          <div className="flex shrink-0 items-center gap-3">
            <Link href="/" className="text-white">
              <FastodonSymbol tone="white" title="Fastodon" className="h-8 w-auto" />
            </Link>
            <p>© {year} Fastodon contributors</p>
          </div>
          {/* Each sentence wraps as a whole: one line when there's room, else a line each. */}
          <p className="text-balance">
            <span className="inline-block">Not affiliated with Mastodon gGmbH.</span>{" "}
            <span className="inline-block">Mastodon is a trademark of Mastodon gGmbH.</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
