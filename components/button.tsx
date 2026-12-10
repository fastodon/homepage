import Link from "next/link"
import type { ComponentProps, ReactNode } from "react"

type Variant = "primary" | "secondary"

// joinmastodon.org's desktop buttons, at the same size on every screen: no icons, two colours, blurple-600 on hover.
const base =
  "inline-flex h-16 w-max items-center justify-center gap-1 rounded-md border-2 px-6 text-center text-b1 font-semibold whitespace-nowrap transition-colors focus:outline-none disabled:pointer-events-none disabled:opacity-50"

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

/** Internal paths go through next/link; absolute URLs are plain anchors. */
export function ButtonLink({ href, variant = "primary", className = "", children, ...rest }: ButtonLinkProps) {
  const cls = buttonClass(variant, className)
  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} className={cls} {...rest}>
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
