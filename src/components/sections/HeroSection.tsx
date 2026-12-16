import Link from "next/link";
import { Download, MapPin } from "lucide-react";
import AgentTrace from "@/components/hero/AgentTrace";
import FadeIn from "@/components/ui/FadeIn";
import SocialLinks from "@/components/ui/SocialLinks";
import { portfolio } from "@/content/portfolio";
import { hasUrl } from "@/content/types";

/** Renders the headline with `highlight` in the accent colour with a soft underline. */
function Headline({ text, highlight }: { text: string; highlight?: string }) {
  if (!highlight || !text.includes(highlight)) return <>{text}</>;
  const [before, after] = text.split(highlight);
  return (
    <>
      {before}
      <span className="text-gradient underline-ochre">
        {highlight}
      </span>
      {after}
    </>
  );
}

export default function HeroSection() {
  const { personal } = portfolio;

  return (
    <section aria-labelledby="hero-title" className="relative -mt-16 overflow-hidden pt-16">
      {/* Background: stone paper, faint map contours and layered hill ridges (local SVGs in public/images/decor) */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-mint/70 via-canvas to-canvas" />
        <div
          className="absolute inset-0 bg-accent opacity-[0.07] [mask-image:url(/images/decor/contours.svg)] [mask-position:center_top] [mask-repeat:no-repeat] [mask-size:cover]"
        />
        <div className="absolute inset-x-0 bottom-0 h-[180px] sm:h-[240px]">
          <div className="absolute inset-0 bg-[#cfdcd2] opacity-50 [mask-image:url(/images/decor/ridge-1.svg)] [mask-size:100%_100%] dark:bg-[#26342d]" />
          <div className="absolute inset-0 bg-[#b9cdbf] opacity-50 [mask-image:url(/images/decor/ridge-2.svg)] [mask-size:100%_100%] dark:bg-[#1f2b25]" />
          <div className="absolute inset-0 bg-canvas [mask-image:url(/images/decor/ridge-3.svg)] [mask-size:100%_100%]" />
        </div>
      </div>

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 [&>*]:min-w-0 px-5 pb-40 pt-14 sm:px-8 sm:pt-20 lg:grid-cols-[1.18fr_0.82fr] lg:pb-52 lg:pt-24">
        <FadeIn>
          <div className="flex items-center gap-4">
            <span className="rounded-full bg-raised p-1 shadow-[var(--shadow)] ring-1 ring-line">
              <img
                src={personal.avatar}
                alt={`Portrait of ${personal.name}`}
                width={80}
                height={80}
                className="h-[72px] w-[72px] rounded-full bg-surface object-cover sm:h-20 sm:w-20"
              />
            </span>
            <div>
              <p className="text-lg font-semibold text-fg">{personal.name}</p>
              <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
                {personal.location && (
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" aria-hidden />
                    {personal.location}
                  </span>
                )}
                {personal.availableForWork && (
                  <span className="inline-flex items-center gap-1.5 text-success">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-50" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
                    </span>
                    Open to work
                  </span>
                )}
              </div>
            </div>
          </div>

          <h1
            id="hero-title"
            className="mt-9 text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.045em] text-balance text-fg sm:text-6xl lg:text-[3.75rem]"
          >
            <Headline text={personal.headline} highlight={personal.headlineHighlight} />
          </h1>

          <p className="mt-6 flex flex-wrap gap-x-2 gap-y-1 text-[15px] font-medium text-fg/85">
            {personal.titles.map((t, i) => (
              <span key={t} className="whitespace-nowrap">
                {t}
                {i < personal.titles.length - 1 && (
                  <span aria-hidden className="ml-2 text-line-strong">/</span>
                )}
              </span>
            ))}
          </p>

          <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-muted">{personal.intro}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="/projects"
              className="inline-flex h-11 items-center rounded-full bg-accent px-6 text-sm font-semibold text-accent-fg shadow-[var(--shadow-accent)] transition hover:-translate-y-0.5 hover:bg-accent-strong"
            >
              View my projects
            </Link>
            {hasUrl(personal.resumeUrl) ? (
              <a
                href={personal.resumeUrl}
                download
                className="inline-flex h-11 items-center gap-2 rounded-full border border-line bg-raised px-5 text-sm font-medium text-fg shadow-[var(--shadow-sm)] transition hover:border-accent/40 hover:text-accent"
              >
                <Download className="h-4 w-4" aria-hidden />
                Download CV
              </a>
            ) : (
              <span
                aria-disabled="true"
                title="Resume will be available soon"
                className="inline-flex h-11 cursor-not-allowed items-center gap-2 rounded-full border border-dashed border-line-strong bg-raised/60 px-5 text-sm text-subtle"
              >
                <Download className="h-4 w-4" aria-hidden />
                Resume coming soon
              </span>
            )}
            <Link
              href="/contact"
              className="inline-flex h-11 items-center gap-1.5 rounded-full px-4 text-sm font-semibold text-accent underline decoration-accent/30 decoration-2 underline-offset-[6px] transition hover:decoration-accent"
            >
              Contact me
            </Link>
          </div>

          <div className="mt-8">
            <SocialLinks />
          </div>
        </FadeIn>

        <div className="lg:pl-4">
          <AgentTrace />
        </div>
      </div>
    </section>
  );
}
