import Link from "next/link"
import { github } from "@/lib/config"
import { FastodonLogo } from "./logo"

/**
 * Floats over the dark hero, well down from the top of the screen in a 6rem bar (5.625rem on
 * phones), as on joinmastodon.org. The hero already has Download, Documentation, Demo and Source
 * buttons, so the header carries only the GitHub mark.
 */
export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-20 pt-4 md:pt-6">
      <nav className="container-site flex h-[5.625rem] items-center justify-between gap-4 md:h-24" aria-label="Main">
        <Link href="/" className="text-white">
          <FastodonLogo className="h-8 w-auto md:h-9" />
        </Link>
        <a href={github.orgUrl} target="_blank" rel="noopener noreferrer" aria-label="Fastodon on GitHub" className="-me-2 rounded-md p-2 text-white/85 transition-colors hocus:text-white">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-7 md:size-8">
            <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
          </svg>
        </a>
      </nav>
    </header>
  )
}
