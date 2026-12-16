import FadeIn from "@/components/ui/FadeIn";
import SectionHeading from "@/components/ui/SectionHeading";
import { colorThemes } from "@/content/colors";
import { portfolio } from "@/content/portfolio";
import { projectThemeStyle } from "@/content/types";

export default function AboutSection({ headingAs = "h2" }: { headingAs?: "h1" | "h2" } = {}) {
  const { about } = portfolio;

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative overflow-hidden border-y border-line bg-raised"
    >
      {/* Decorative colour blobs */}
      <div className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
      <SectionHeading as={headingAs} id="about" title={about.heading} />

      <div className="mt-12 grid gap-14 lg:grid-cols-[1.25fr_0.75fr]">
        <FadeIn className="max-w-[62ch] space-y-5 text-[17px] leading-[1.75] text-muted">
          {about.paragraphs.map((p, i) => (
            <p key={i} className={i === 0 ? "text-fg" : undefined}>
              {p}
            </p>
          ))}
        </FadeIn>

        <FadeIn delay={0.08} className="space-y-10">
          <div>
            <h3 className="text-sm font-medium text-fg">How I work</h3>
            <ul className="mt-4 space-y-3">
              {about.approach.map((item, i) => (
                <li
                  key={item.title}
                  style={projectThemeStyle(colorThemes[item.color])}
                  className="color-theme group flex gap-4 rounded-2xl border border-line bg-gradient-to-br from-[var(--p-tint)] to-raised p-4 shadow-[var(--shadow-sm)] transition duration-300 hover:-translate-y-0.5 hover:border-[color:var(--p-accent)]/40 hover:shadow-[0_16px_32px_-18px_var(--p-shadow-strong)]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--p-from)] to-[var(--p-to)] font-mono text-sm font-semibold text-white shadow-[0_8px_16px_-8px_var(--p-shadow-strong)]">
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-[15px] font-semibold text-fg">{item.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{item.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-medium text-fg">What I focus on</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {about.focusAreas.map((area) => (
                <li
                  key={area}
                  className="rounded-full border border-line bg-raised px-3 py-1 text-[13px] font-medium text-fg transition hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent"
                >
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      </div>
      </div>
    </section>
  );
}
