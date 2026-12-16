import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";

/** Closing call-to-action on the home page, linking to /contact. */
export default function ContactCta() {
  return (
    <section aria-labelledby="cta-title" className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
      <FadeIn>
        <div className="relative overflow-hidden rounded-[2rem] bg-[#2e5e4e] px-6 pb-20 pt-14 text-center shadow-[var(--shadow)] sm:px-12">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-white opacity-[0.08] [mask-image:url(/images/decor/contours.svg)] [mask-position:center] [mask-repeat:no-repeat] [mask-size:cover]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-[#234a3d] [mask-image:url(/images/decor/ridge-2.svg)] [mask-size:100%_100%]"
          />
          <h2
            id="cta-title"
            className="relative text-3xl font-semibold tracking-[-0.03em] text-[#f4f5f1] sm:text-4xl"
          >
            Have a project in mind?
          </h2>
          <p className="relative mx-auto mt-3 max-w-xl text-base leading-relaxed text-[#d6e2da]">
            AI features, automation workflows or a full-stack build: send a message and I&apos;ll
            reply by email.
          </p>
          <Link
            href="/contact"
            className="group relative mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-[#f4f5f1] px-7 text-sm font-semibold text-[#234a3d] shadow-md transition hover:-translate-y-0.5"
          >
            Get in touch
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
      </FadeIn>
    </section>
  );
}
