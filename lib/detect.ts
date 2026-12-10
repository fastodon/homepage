import { platformById, type Arch, type Os, type Platform } from "./platforms"

export type Detected = {
  os: Os | null
  arch: Arch | null
  /** Phones and tablets: Fastodon is server software, so we don't pick for them. */
  mobile: boolean
}

type UAData = {
  platform?: string
  mobile?: boolean
  getHighEntropyValues?: (hints: string[]) => Promise<{ architecture?: string; bitness?: string }>
}

/** Best effort, in the browser only. */
export async function detectPlatform(): Promise<Detected> {
  const nav = navigator as Navigator & { userAgentData?: UAData }
  const ua = nav.userAgent
  const uaData = nav.userAgentData

  const touchMac = /Macintosh/.test(ua) && nav.maxTouchPoints > 1 // iPadOS asks for the desktop site
  const mobile = Boolean(uaData?.mobile) || /Android|iPhone|iPad|iPod/.test(ua) || touchMac

  let os: Os | null = null
  const p = uaData?.platform ?? ""
  if (/^mac/i.test(p) || (!p && /Mac OS X|Macintosh/.test(ua))) os = "macos"
  else if (/^win/i.test(p) || (!p && /Windows/.test(ua))) os = "windows"
  else if (/linux|chrome os|chromeos/i.test(p) || (!p && /Linux|CrOS|X11/.test(ua))) os = "linux"

  let arch: Arch | null = null

  // Chromium browsers say what the CPU is when asked.
  if (uaData?.getHighEntropyValues) {
    try {
      const v = await uaData.getHighEntropyValues(["architecture", "bitness"])
      if (v.architecture === "arm") arch = v.bitness === "32" ? "armv7" : "aarch64"
      else if (v.architecture === "x86" && v.bitness !== "32") arch = "x86_64"
    } catch {
      // Denied: fall through to the user agent string.
    }
  }

  if (!arch) {
    if (os === "linux") {
      if (/aarch64|arm64/i.test(ua)) arch = "aarch64"
      else if (/armv7|armv8l|armhf/i.test(ua)) arch = "armv7"
      else if (/x86_64|amd64|x64/i.test(ua)) arch = "x86_64"
    } else if (os === "windows") {
      if (/ARM64|aarch64/i.test(ua)) arch = "aarch64"
      else if (/Win64|WOW64|x64/i.test(ua)) arch = "x86_64"
    } else if (os === "macos") {
      // Safari and Firefox report "Intel Mac OS X" on every Mac; the GPU name is a better hint.
      arch = macArchFromGpu()
    }
  }

  // Nothing to go on: assume the usual CPU for the system.
  if (!arch && os) arch = os === "macos" ? "aarch64" : "x86_64"
  return { os, arch, mobile }
}

function macArchFromGpu(): Arch | null {
  try {
    const gl = document.createElement("canvas").getContext("webgl")
    if (!gl) return null
    const ext = gl.getExtension("WEBGL_debug_renderer_info")
    const renderer = String(gl.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER))
    if (/Apple M\d|Apple GPU/i.test(renderer)) return "aarch64"
    if (/Intel|AMD|Radeon|NVIDIA/i.test(renderer)) return "x86_64"
  } catch {
    // No WebGL.
  }
  return null
}

/** The build to offer first. Glibc on Linux: it is what most distributions use. */
export function recommendedPlatform(d: Detected | null): Platform | null {
  if (!d || d.mobile || !d.os || !d.arch) return null
  if (d.os === "linux") return platformById(`linux-${d.arch}`)
  if (d.os === "macos") return platformById(`macos-${d.arch === "x86_64" ? "x86_64" : "aarch64"}`)
  return platformById(`windows-${d.arch === "aarch64" ? "aarch64" : "x86_64"}`)
}
