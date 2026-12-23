/**
 * Where everything lives. The docs are a separate deployment, so links to them are absolute.
 * Override the two origins with NEXT_PUBLIC_SITE_URL and NEXT_PUBLIC_DOCS_URL, e.g. to point
 * at localhost while developing.
 */

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://fastodon.org").replace(/\/$/, "")
export const docsUrl = (process.env.NEXT_PUBLIC_DOCS_URL || "https://docs.fastodon.org").replace(/\/$/, "")
export const demoUrl = "https://demo.fastodon.org"

export const github = {
  url: "https://github.com/fastodon/fastodon",
  orgUrl: "https://github.com/fastodon",
}

/** The newest release and its downloads. Overridable to preview the download menu against a mock release. */
export const latestReleaseUrl = process.env.NEXT_PUBLIC_RELEASE_API_URL || "https://api.fastodon.org/releases/latest"

/** The registry pages of the images .github/workflows/docker.yml pushes (linux/amd64 and linux/arm64). */
export const images = {
  ghcr: "https://github.com/fastodon/fastodon/pkgs/container/fastodon",
  dockerHub: "https://hub.docker.com/r/fastodon/fastodon",
}
