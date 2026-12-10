// Draws app/opengraph-image.png, the 1200×630 picture shown when fastodon.org is shared.
// Needs Google Chrome (set CHROME to use another Chromium) and a network connection, for the font.
//   npm run og-image
import { execFileSync } from "node:child_process"
import { copyFileSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { pathToFileURL } from "node:url"

const root = join(import.meta.dirname, "..")
const chrome =
  process.env.CHROME ?? (process.platform === "darwin" ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" : "google-chrome")

const logo = readFileSync(join(root, "components/logo.tsx"), "utf8")
const logoPath = (name) => logo.match(new RegExp(`const ${name} = "([^"]+)"`))[1]
/** The "fastodon" wordmark. The site itself doesn't show it, so it lives here. */
const WORDMARK = "M5.495 38.491V18.138H0L2.166 11.4316H5.495V9.6804C5.495 5.9574 6.408 3.3501 8.286 1.9491C10.3662 0.4962 13.9142 0.0552 18.8002 0.6L16.7558 6.9303C15.643 6.8265 14.215 6.8784 13.508 7.1508C12.543 7.527 12.029 8.3442 12.029 9.6933V11.4316H18.861L16.695 18.138H12.029V38.491ZM39.2474 30.4743C40.6236 29.0085 41.2796 27.1795 41.2796 24.9613C41.2796 22.7431 40.6236 20.9011 39.2474 19.5001C37.9226 18.0343 36.2506 17.3338 34.2184 17.3338C32.1862 17.3338 30.5142 18.0343 29.1894 19.5001C27.8646 20.9011 27.2087 22.7431 27.2087 24.9613C27.2087 27.1795 27.8646 29.0215 29.1894 30.4743C30.5142 31.8753 32.1862 32.5888 34.2184 32.5888C36.2506 32.5888 37.9226 31.8883 39.2474 30.4743ZM41.2796 11.4316H47.8263V38.491H41.2796V35.2999C39.2988 37.9462 36.5593 39.2563 32.9965 39.2563C29.4338 39.2563 26.6942 37.9073 24.2633 35.1442C21.871 32.3812 20.662 28.9696 20.662 24.9743C20.662 20.9789 21.8838 17.6192 24.2633 14.8561C26.707 12.0931 29.601 10.6922 32.9965 10.6922C36.3921 10.6922 39.2988 11.9894 41.2796 14.6356V11.4445V11.4316ZM69.8717 24.4683C71.8007 25.9342 72.7657 27.9837 72.7137 30.5781C72.7137 33.3411 71.7497 35.5075 69.7687 37.0122C67.7877 38.478 65.3957 39.2304 62.5017 39.2304C57.2667 39.2304 53.7167 37.0641 51.8387 32.7963L57.5237 29.3847C58.2827 31.7067 59.9547 32.9001 62.5017 32.9001C64.8427 32.9001 65.9997 32.1477 65.9997 30.5781C65.9997 29.4366 64.4827 28.4118 61.3827 27.6075C60.2127 27.2833 59.2477 26.959 58.4887 26.6865C57.4217 26.2585 56.5077 25.7655 55.7497 25.1688C53.8717 23.703 52.9067 21.7572 52.9067 19.2666C52.9067 16.6203 53.8197 14.5059 55.6467 12.9882C57.5237 11.4186 59.8137 10.6662 62.5527 10.6662C66.9267 10.6662 70.1157 12.5601 72.1997 16.3998L66.6177 19.6428C65.8077 17.8008 64.4307 16.8798 62.5527 16.8798C60.5727 16.8798 59.6077 17.6321 59.6077 19.098C59.6077 20.2395 61.1257 21.2643 64.2257 22.0685C66.6177 22.6134 68.4957 23.4176 69.8587 24.4554L69.8717 24.4683ZM90.6947 18.138H84.9587V29.3977C84.9587 30.7468 85.4727 31.564 86.4377 31.9402C87.1447 32.2126 88.5727 32.2645 90.7077 32.1607V38.491C86.2967 39.0358 83.0937 38.5948 81.2157 37.1419C79.3377 35.7409 78.4247 33.1336 78.4247 29.4106V18.138H74.0127V11.4316H78.4247V5.9704L84.9717 3.8559V11.4316H90.7077V18.138H90.6947ZM111.5697 30.3187C112.8947 28.9177 113.5507 27.1276 113.5507 24.9613C113.5507 22.795 112.8947 21.0178 111.5697 19.6039C110.2447 18.2029 108.6247 17.4894 106.6437 17.4894C104.6627 17.4894 103.0427 18.1899 101.7177 19.6039C100.4447 21.0697 99.7887 22.8469 99.7887 24.9613C99.7887 27.0757 100.4447 28.8529 101.7177 30.3187C103.0427 31.7196 104.6627 32.4331 106.6437 32.4331C108.6247 32.4331 110.2447 31.7326 111.5697 30.3187ZM97.1007 35.1313C94.5147 32.3682 93.2417 29.0215 93.2417 24.9613C93.2417 20.9011 94.5147 17.6062 97.1007 14.8432C99.6857 12.0802 102.8877 10.6792 106.6437 10.6792C110.3997 10.6792 113.6017 12.0802 116.1877 14.8432C118.7727 17.6062 120.0977 21.0178 120.0977 24.9613C120.0977 28.9047 118.7727 32.3682 116.1877 35.1313C113.6017 37.8943 110.4507 39.2434 106.6437 39.2434C102.8367 39.2434 99.6857 37.8943 97.1007 35.1313ZM141.9887 30.4743C143.3127 29.0085 143.9687 27.1795 143.9687 24.9613C143.9687 22.7431 143.3127 20.9011 141.9887 19.5001C140.6637 18.0343 138.9917 17.3338 136.9597 17.3338C134.9267 17.3338 133.2547 18.0343 131.8787 19.5001C130.5537 20.9011 129.8977 22.7431 129.8977 24.9613C129.8977 27.1795 130.5537 29.0215 131.8787 30.4743C133.2547 31.8753 134.9787 32.5888 136.9597 32.5888C138.9397 32.5888 140.6637 31.8883 141.9887 30.4743ZM143.9687 0.6H150.5157V38.491H143.9687V35.2999C142.0397 37.9462 139.2997 39.2563 135.7377 39.2563C132.1747 39.2563 129.3967 37.9073 126.9527 35.1442C124.5607 32.3812 123.3517 28.9696 123.3517 24.9743C123.3517 20.9789 124.5737 17.6192 126.9527 14.8561C129.3837 12.0931 132.3287 10.6922 135.7377 10.6922C139.1457 10.6922 142.0397 11.9894 143.9687 14.6356V0.613V0.6ZM173.5257 30.3057C174.8507 28.9047 175.5067 27.1146 175.5067 24.9483C175.5067 22.782 174.8507 21.0048 173.5257 19.5909C172.2007 18.1899 170.5807 17.4765 168.5997 17.4765C166.6187 17.4765 164.9977 18.177 163.6737 19.5909C162.3997 21.0567 161.7437 22.8339 161.7437 24.9483C161.7437 27.0627 162.3997 28.8399 163.6737 30.3057C164.9977 31.7067 166.6187 32.4201 168.5997 32.4201C170.5807 32.4201 172.2007 31.7196 173.5257 30.3057ZM159.0557 35.1183C156.4707 32.3553 155.1977 29.0085 155.1977 24.9483C155.1977 20.8881 156.4707 17.5932 159.0557 14.8302C161.6417 12.0672 164.8437 10.6662 168.5997 10.6662C172.3547 10.6662 175.5577 12.0672 178.1427 14.8302C180.7287 17.5932 182.0527 21.0048 182.0527 24.9483C182.0527 28.8918 180.7287 32.3553 178.1427 35.1183C175.5577 37.8813 172.4067 39.2304 168.5997 39.2304C164.7927 39.2304 161.6417 37.8813 159.0557 35.1183ZM210.3877 21.861V38.478H203.8407V22.7301C203.8407 20.94 203.3907 19.5909 202.4647 18.5661C201.6027 17.6451 200.3817 17.1651 198.8117 17.1651C195.1077 17.1651 193.2297 19.3833 193.2297 23.8716V38.478H186.6837V11.4316H193.2297V14.467C194.7987 11.9245 197.2947 10.6792 200.7927 10.6792C203.5837 10.6792 205.8737 11.6521 207.6487 13.6498C209.4747 15.6474 210.3877 18.3586 210.3877 21.874"

// The same 90 stars every time: mulberry32, seeded.
let seed = 11
function random() {
  seed = (seed + 0x6d2b79f5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}
const stars = Array.from({ length: 90 }, () => {
  const cx = (random() * 1200).toFixed(1)
  const cy = (random() * 630).toFixed(1)
  const r = (0.5 + random() * random() * 1.8).toFixed(2)
  const opacity = (0.2 + random() * 0.6).toFixed(2)
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" opacity="${opacity}"/>`
}).join("")

const html = `<!doctype html>
<meta charset="utf-8">
<style>
  @font-face { font-family: Manrope; src: url(manrope.woff2) format("woff2"); font-weight: 200 800 }
  * { margin: 0; box-sizing: border-box }
  html, body { width: 1200px; height: 630px; overflow: hidden }
  body { position: relative; background: #1d0023; color: #fff; font-family: Manrope, sans-serif; -webkit-font-smoothing: antialiased }
  .bg {
    position: absolute; inset: 0;
    background:
      radial-gradient(760px 560px at 96% 50%, rgba(99, 100, 255, .5), transparent 70%),
      radial-gradient(620px 440px at -4% 112%, rgba(131, 68, 145, .5), transparent 70%);
  }
  .stars { position: absolute; inset: 0; width: 1200px; height: 630px }
  .symbol {
    position: absolute; right: -150px; top: 50%; height: 540px; width: auto;
    transform: translateY(-50%) rotate(9deg);
    filter: drop-shadow(0 30px 90px rgba(99, 100, 255, .55));
  }
  .wrap { position: absolute; left: 88px; top: 0; bottom: 0; width: 700px; display: flex; flex-direction: column; justify-content: center }
  .wordmark { height: 40px; width: auto; align-self: flex-start }
  h1 { margin: 48px 0 0 -4px; font-size: 80px; line-height: 1.16; font-weight: 800; letter-spacing: -.03em }
  h1 em { font-style: normal; background: linear-gradient(90deg, #9a9dff, #d9a6e6); -webkit-background-clip: text; color: transparent }
  p { margin-top: 26px; font-size: 32px; line-height: 1.3; font-weight: 600; color: rgba(255, 255, 255, .75) }
</style>
<div class="bg"></div>
<svg class="stars">${stars}</svg>
<svg class="symbol" viewBox="0 0 61 65">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#6364FF"/><stop offset="1" stop-color="#563ACC"/></linearGradient>
  </defs>
  <path d="${logoPath("SYMBOL_BUBBLE")}" fill="url(#g)"/>
  <path d="${logoPath("SYMBOL_F")}" fill="#fff"/>
</svg>
<div class="wrap">
  <svg class="wordmark" viewBox="0 0 210.39 40" fill="#fff"><path d="${WORDMARK}"/></svg>
  <h1>Mastodon,<br>fully rewritten<br>in <em>Rust.</em></h1>
  <p>One binary, runs your server anywhere.</p>
</div>`

async function get(url, headers) {
  const response = await fetch(url, { headers })
  if (!response.ok) throw new Error(`${url}: ${response.status}`)
  return response
}
// Manrope's latin file from Google Fonts, the one next/font gives the site. Google picks the
// format by browser, so ask as Chrome.
const asChrome = { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36" }
const fonts = await (await get("https://fonts.googleapis.com/css2?family=Manrope:wght@200..800", asChrome)).text()
const font = await (await get(fonts.split("/* latin */")[1].match(/url\((.+?)\)/)[1])).arrayBuffer()

const dir = mkdtempSync(join(tmpdir(), "og-image-"))
try {
  writeFileSync(join(dir, "manrope.woff2"), Buffer.from(font))
  writeFileSync(join(dir, "og.html"), html)
  execFileSync(chrome, [
    "--headless",
    "--disable-gpu",
    "--hide-scrollbars",
    "--force-device-scale-factor=1",
    "--window-size=1200,630",
    "--virtual-time-budget=2000",
    `--screenshot=${join(dir, "og.png")}`,
    pathToFileURL(join(dir, "og.html")).href,
  ], { stdio: "ignore" })
  copyFileSync(join(dir, "og.png"), join(root, "app/opengraph-image.png"))
  console.log("Wrote app/opengraph-image.png")
} finally {
  rmSync(dir, { recursive: true, force: true })
}
