import Link from "next/link"
import type { ComponentProps, ReactNode } from "react"

type Variant = "primary" | "secondary"

// joinmastodon.org's desktop buttons: no icons, two colours, blurple-600 on hover. Smaller on phones,
// and smaller again under 360px, so Download and Documentation still fit side by side.
const base =
  "inline-flex h-12 w-max items-center justify-center gap-1 rounded-md border-2 px-3 text-center text-b3 font-semibold whitespace-nowrap transition-colors focus:outline-none disabled:pointer-events-none disabled:opacity-50 xs:px-4 xs:text-b2 sm:h-16 sm:px-6 sm:text-b1"

const variants: Record<Variant, string> = {
  primary: "border-blurple-500 bg-blurple-500 text-white hocus:border-blurple-600 hocus:bg-blurple-600",
  secondary: "border-white bg-white text-blurple-500 hocus:border-blurple-600 hocus:bg-blurple-600 hocus:text-white",
}

export function buttonClass(variant: Variant = "primary", extra = "") {
  return `${base} ${variants[variant]} ${extra}`.trim()
}

type ButtonLinkProps = Omit<ComponentProps<"a">, "href"> & {
  href: string
  variant?: Variant
  children: ReactNode
}

/** Internal paths go through next/link; absolute URLs are plain anchors, opened in a new tab. */
export function ButtonLink({ href, variant = "primary", className = "", children, ...rest }: ButtonLinkProps) {
  const cls = buttonClass(variant, className)
  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  )
}
