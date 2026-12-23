import { latestReleaseUrl } from "./config"
import { PLATFORMS, type Platform } from "./platforms"

type Build = { platform: Platform; url: string }

/** `version` is the tag without its "v" (5.0.1 for v5.0.1); the tag is also the Docker image tag. */
export type Release = { version: string; tag: string; builds: Build[] }

/** `none`: the API answered and there is no release yet. `unknown`: we could not ask. */
export type ReleaseState = { kind: "release"; release: Release } | { kind: "none" } | { kind: "unknown" }

/** What api.fastodon.org/releases/latest answers. */
type ApiRelease = { version: string; tag: string; assets: { name: string; url: string }[] }

function toRelease(api: ApiRelease): Release {
  const builds: Build[] = []
  for (const platform of PLATFORMS) {
    // Matching on the suffix keeps "-linux-x86_64" from also catching "-linux-musl-x86_64".
    const asset = api.assets.find((a) => a.name.startsWith("fastodon-") && a.name.endsWith(`-${platform.id}.${platform.ext}`))
    if (asset) builds.push({ platform, url: asset.url })
  }
  return { version: api.version, tag: api.tag, builds }
}

/** The API answers 404 until the first release is published. */
export async function fetchLatestRelease(): Promise<ReleaseState> {
  try {
    const res = await fetch(latestReleaseUrl)
    if (res.status === 404) return { kind: "none" }
    if (!res.ok) return { kind: "unknown" }
    return { kind: "release", release: toRelease((await res.json()) as ApiRelease) }
  } catch {
    return { kind: "unknown" }
  }
}
