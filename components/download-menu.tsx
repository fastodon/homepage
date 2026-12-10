"use client"

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react"
import { images } from "@/lib/config"
import { PLATFORMS, type Platform } from "@/lib/platforms"
import type { Release } from "@/lib/release"
import { buttonClass } from "./button"
import { useRelease } from "./release-context"

type Registry = keyof typeof images
type Item = { key: string; label: string; href?: string; copy?: string; mine?: boolean }

const REGISTRY_NAMES: Record<Registry, string> = { ghcr: "GHCR", dockerHub: "Docker Hub" }
// flex-wrap: on the narrowest phones the "This device" badge drops under its label, so the menu fits.
const item =
  "flex w-full flex-wrap items-center gap-2 rounded-md px-3 py-2 text-left text-b3 font-semibold whitespace-nowrap focus:bg-blurple-500/10 focus:text-blurple-600 focus:outline-none aria-disabled:cursor-default aria-disabled:text-gray-2 aria-disabled:focus:bg-gray-5"

/**
 * One Download button. It opens a menu (the WAI-ARIA menu button pattern) with a column
 * per system; each entry downloads that build, or copies the docker pull command.
 */
export function DownloadMenu() {
  const { state, recommended } = useRelease()
  const id = useId()
  const button = useRef<HTMLButtonElement>(null)
  const menu = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState<string | null>(null)

  const release = state.kind === "release" ? state.release : null
  const groups = columns(release, recommended)

  // On opening, put focus on this device's build, else the first entry.
  useEffect(() => {
    if (!open) return
    const items = menu.current?.querySelectorAll<HTMLElement>("[role=menuitem]")
    ;(menu.current?.querySelector<HTMLElement>("[data-mine]") ?? items?.[0])?.focus()
  }, [open])

  function close(refocus: boolean) {
    setOpen(false)
    if (refocus) button.current?.focus()
  }

  function onMenuKey(e: KeyboardEvent) {
    const items = [...(menu.current?.querySelectorAll<HTMLElement>("[role=menuitem]") ?? [])]
    const i = items.indexOf(document.activeElement as HTMLElement)
    const to = (n: number) => items[(n + items.length) % items.length]?.focus()
    const keys: Record<string, () => void> = {
      ArrowDown: () => to(i + 1),
      ArrowUp: () => to(i - 1),
      Home: () => to(0),
      End: () => to(items.length - 1),
      Escape: () => close(true),
    }
    if (e.key === "Tab") return close(false)
    if (keys[e.key]) {
      e.preventDefault()
      keys[e.key]()
    }
  }

  async function copy(it: Item) {
    try {
      await navigator.clipboard.writeText(it.copy!)
      setCopied(it.key)
      setTimeout(() => setCopied(null), 1600)
    } catch {
      // Clipboard blocked: nothing else to do from a menu.
    }
  }

  return (
    <div>
      <button
        ref={button}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={`${id}-menu`}
        // Keep focus where it is, so the open menu doesn't blur and close before the click toggles it.
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => (open ? close(true) : setOpen(true))}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault()
            setOpen(true)
          }
        }}
        className={buttonClass("primary", "aria-expanded:border-blurple-600 aria-expanded:bg-blurple-600")}
      >
        Download
        {/* The release the menu offers, set off by a thin divider. Before the first one, just "Download". */}
        {release && (
          <>
            <span aria-hidden className="mx-2 h-5 w-px bg-white/40 sm:mx-3 sm:h-6" />
            {release.tag}
          </>
        )}
        <svg aria-hidden viewBox="0 0 20 20" className={`size-4 transition-transform sm:size-5 ${open ? "rotate-180" : ""}`}>
          <path d="m5 7.5 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div
          ref={menu}
          id={`${id}-menu`}
          role="menu"
          aria-label="Downloads"
          tabIndex={-1}
          onKeyDown={onMenuKey}
          onBlur={(e) => {
            const to = e.relatedTarget as Node | null
            if (!to || (!e.currentTarget.contains(to) && to !== button.current)) setOpen(false)
          }}
          // No top: it stays where it would be in the flow, right under the button even when the
          // row wraps, while left-1/2 centres it on the whole row. Columns: 2, then 3 from xs (three
          // need 296px plus the margins; phones never show the badge), then all 5 from sm.
          className="absolute left-1/2 z-30 mt-3 grid w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 grid-cols-[repeat(2,auto)] gap-x-1 gap-y-2 rounded-xl bg-white p-2 text-left text-black xs:grid-cols-[repeat(3,auto)] sm:grid-cols-[repeat(5,auto)]"
        >
          {groups.map((g, gi) => (
            // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- a menu's groups have no HTML element
            <div key={g.label} role="group" aria-labelledby={`${id}-g${gi}`}>
              <p id={`${id}-g${gi}`} className="px-3 pt-2 pb-1 text-b4 font-bold tracking-wider whitespace-nowrap text-gray-2 uppercase">
                {g.label}
              </p>
              {g.items.map((it) => {
                const label = (
                  <>
                    {copied === it.key ? "Copied" : it.label}
                    {it.mine && <span className="rounded-full bg-blurple-500/10 px-2 py-0.5 text-b4 font-bold text-blurple-600">This device</span>}
                  </>
                )
                const common = { role: "menuitem", tabIndex: -1, className: item, "data-mine": it.mine || undefined }
                if (it.href) {
                  return (
                    <a key={it.key} href={it.href} onClick={() => close(false)} {...common}>
                      {label}
                    </a>
                  )
                }
                if (it.copy) {
                  return (
                    <button key={it.key} type="button" onClick={() => copy(it)} title={it.copy} {...common}>
                      {label}
                    </button>
                  )
                }
                return (
                  <span key={it.key} aria-disabled="true" {...common}>
                    {label}
                  </span>
                )
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

/** A column per system; Linux is split into glibc and musl builds. */
function columns(release: Release | null, recommended: Platform | null): { label: string; items: Item[] }[] {
  const builds = (match: (p: Platform) => boolean): Item[] =>
    PLATFORMS.filter(match).map((p) => ({
      key: p.id,
      label: p.label,
      href: release?.builds.find((b) => b.platform.id === p.id)?.url,
      mine: recommended?.id === p.id,
    }))
  return [
    { label: "Linux", items: builds((p) => p.os === "linux" && p.libc === "glibc") },
    { label: "Linux (musl)", items: builds((p) => p.libc === "musl") },
    { label: "macOS", items: builds((p) => p.os === "macos") },
    { label: "Windows", items: builds((p) => p.os === "windows") },
    {
      label: "Docker",
      items: (Object.keys(images) as Registry[]).map((r) => ({
        key: r,
        label: REGISTRY_NAMES[r],
        copy: release ? `docker pull ${images[r].name}:${release.version}` : undefined,
      })),
    },
  ]
}

