/**
 * The ten builds .github/workflows/release.yml publishes, named
 * fastodon-<tag>-<id>.tar.gz (.zip on Windows), each with a .sha256 beside it.
 */

export type Os = "linux" | "macos" | "windows"
export type Arch = "x86_64" | "aarch64" | "armv7"

export type Platform = {
  id: string
  os: Os
  arch: Arch
  libc?: "glibc" | "musl"
  /** The name within its column of the download menu. */
  label: string
  ext: "tar.gz" | "zip"
}

export const PLATFORMS: Platform[] = [
  { id: "linux-x86_64", os: "linux", arch: "x86_64", libc: "glibc", label: "x86-64", ext: "tar.gz" },
  { id: "linux-aarch64", os: "linux", arch: "aarch64", libc: "glibc", label: "ARM64", ext: "tar.gz" },
  { id: "linux-armv7", os: "linux", arch: "armv7", libc: "glibc", label: "ARMv7", ext: "tar.gz" },
  { id: "linux-musl-x86_64", os: "linux", arch: "x86_64", libc: "musl", label: "x86-64", ext: "tar.gz" },
  { id: "linux-musl-aarch64", os: "linux", arch: "aarch64", libc: "musl", label: "ARM64", ext: "tar.gz" },
  { id: "linux-musl-armv7", os: "linux", arch: "armv7", libc: "musl", label: "ARMv7", ext: "tar.gz" },
  { id: "macos-aarch64", os: "macos", arch: "aarch64", label: "Apple silicon", ext: "tar.gz" },
  { id: "macos-x86_64", os: "macos", arch: "x86_64", label: "Intel", ext: "tar.gz" },
  { id: "windows-x86_64", os: "windows", arch: "x86_64", label: "x64", ext: "zip" },
  { id: "windows-aarch64", os: "windows", arch: "aarch64", label: "ARM64", ext: "zip" },
]

export function platformById(id: string) {
  return PLATFORMS.find((p) => p.id === id) ?? null
}
