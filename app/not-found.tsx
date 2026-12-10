import { ButtonLink } from "@/components/button"
import { SiteHeader } from "@/components/header"

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <section className="relative flex flex-1 items-center">
        <div className="container-site relative w-full py-40 text-center">
          <p className="text-b2 font-bold text-nightshade-100">404</p>
          <h1 className="mt-4 text-h4 font-bold md:text-h2">This page wandered off</h1>
          <p className="mt-4 text-b1 text-white/80">It isn’t here, or it never was.</p>
          <ButtonLink href="/" variant="secondary" className="mt-10">
            Back to the home page
          </ButtonLink>
        </div>
      </section>
    </>
  )
}
