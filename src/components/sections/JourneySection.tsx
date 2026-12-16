import FadeIn from "@/components/ui/FadeIn";
import SectionHeading from "@/components/ui/SectionHeading";
import { colorThemes, type ColorName } from "@/content/colors";
import { portfolio } from "@/content/portfolio";
import { projectThemeStyle } from "@/content/types";

// Timeline markers cycle through these colours.
const markerColors: ColorName[] = ["lake", "pine", "ochre"];

export default function JourneySection({ headingAs = "h2" }: { headingAs?: "h1" | "h2" } = {}) {
  const { journey } = portfolio;

  return (
    <section
      id="journey"
      aria-labelledby="journey-title"
      className="relative overflow-hidden bg-canvas"
    >
      <div className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
        <SectionHeading
          as={headingAs}
          id="journey"
          title="How my work has grown"
          lead="Each stage built on the last, from web fundamentals to AI agents and the infrastructure that runs them."
        />

        <ol className="relative mt-14 max-w-3xl">
          {/* vertical rail */}
          <span
            aria-hidden
            className="absolute bottom-3 left-[15px] top-3 w-px bg-gradient-to-b from-signal/50 via-accent/50 to-ochre/50"
          />
          {journey.map((entry, i) => {
            const isLatest = i === journey.length - 1;
            return (
              <li
                key={entry.title}
                style={projectThemeStyle(colorThemes[markerColors[i % markerColors.length]])}
                className="color-theme relative pb-11 last:pb-0"
              >
                <FadeIn delay={i * 0.05} className="grid grid-cols-[32px_1fr] gap-5">
                  <span
                    className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full border font-mono text-[12px] ${
                      isLatest
                        ? "border-transparent bg-gradient-to-br from-[var(--p-from)] to-[var(--p-to)] text-white shadow-[0_8px_18px_-6px_var(--p-shadow-strong)]"
                        : "border-[color:var(--p-accent)]/40 bg-[var(--p-tint)] text-[color:var(--p-text)]"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <div className="rounded-2xl border border-line bg-raised/80 p-5 shadow-[var(--shadow-sm)] backdrop-blur transition duration-300 hover:border-[color:var(--p-accent)]/40 hover:shadow-[0_16px_32px_-20px_var(--p-shadow-strong)]">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="text-lg font-semibold tracking-[-0.02em] text-fg">
                        {entry.title}
                      </h3>
                      {entry.period && <span className="text-sm text-subtle">{entry.period}</span>}
                      {isLatest && !entry.period && (
                        <span className="rounded-full bg-gradient-to-r from-[var(--p-from)] to-[var(--p-to)] px-2 py-0.5 text-xs font-semibold text-white">Now</span>
                      )}
                    </div>
                    {entry.place && <p className="mt-0.5 text-sm text-muted">{entry.place}</p>}
                    <p className="mt-2 max-w-[62ch] text-[15px] leading-relaxed text-muted">
                      {entry.description}
                    </p>
                    {entry.highlights.length > 0 && (
                      <ul className="mt-3 flex flex-wrap gap-1.5">
                        {entry.highlights.map((h) => (
                          <li
                            key={h}
                            className="rounded-md bg-[var(--p-tint)] px-2 py-0.5 font-mono text-[11.5px] font-medium text-[color:var(--p-text)]"
                          >
                            {h}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </FadeIn>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
