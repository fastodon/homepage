"use client"

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import { detectPlatform, recommendedPlatform, type Detected } from "@/lib/detect"
import type { Platform } from "@/lib/platforms"
import { fetchLatestRelease, type ReleaseState } from "@/lib/release"

type Value = { state: ReleaseState; recommended: Platform | null }

const ReleaseContext = createContext<Value | null>(null)

/**
 * The page is built with whatever release existed at build time; the browser then asks
 * api.fastodon.org again, so a new release shows up without a rebuild.
 */
export function ReleaseProvider({ initial, children }: { initial: ReleaseState; children: ReactNode }) {
  const [state, setState] = useState<ReleaseState>(initial)
  const [detected, setDetected] = useState<Detected | null>(null)

  useEffect(() => {
    let cancelled = false
    detectPlatform().then((d) => !cancelled && setDetected(d))

    // Keep the build-time answer if the API can't be reached now.
    fetchLatestRelease().then((fresh) => !cancelled && fresh.kind !== "unknown" && setState(fresh))
    return () => {
      cancelled = true
    }
  }, [])

  const value = useMemo(() => ({ state, recommended: recommendedPlatform(detected) }), [state, detected])

  return (
    <ReleaseContext value={value}>
      {children}
    </ReleaseContext>
  )
}

export function useRelease() {
  const v = useContext(ReleaseContext)
  if (!v) throw new Error("useRelease needs a <ReleaseProvider>")
  return v
}
