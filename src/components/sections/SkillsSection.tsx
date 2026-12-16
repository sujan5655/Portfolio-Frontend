import { BrainCircuit, Cloud, Code2, Database, LayoutTemplate, Server } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import SectionHeading from "@/components/ui/SectionHeading";
import { portfolio } from "@/content/portfolio";
import { colorThemes } from "@/content/colors";
import type { SkillIcon } from "@/content/types";
import { projectThemeStyle } from "@/content/types";

const icons: Record<SkillIcon, React.ComponentType<{ className?: string }>> = {
  code: Code2,
  brain: BrainCircuit,
  server: Server,
  layout: LayoutTemplate,
  database: Database,
  cloud: Cloud,
};

export default function SkillsSection({ headingAs = "h2" }: { headingAs?: "h1" | "h2" } = {}) {
  const { skills } = portfolio;

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="bg-mint/50"
    >
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
        <SectionHeading
          as={headingAs}
          id="skills"
          title="Tools I build with"
          lead="From the model layer to the deployment pipeline, these are the languages, frameworks and platforms I use in my projects."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, index) => {
            const Icon = icons[group.icon] ?? Code2;
            // The AI card spans two columns only when that fills the last row evenly.
            const wide = group.icon === "brain" && skills.length % 3 === 2;
            return (
              <FadeIn
                key={group.category}
                delay={index * 0.04}
                className={wide ? "lg:col-span-2" : undefined}
              >
                <div
                  style={projectThemeStyle(colorThemes[group.color])}
                  className="color-theme group relative h-full overflow-hidden rounded-2xl border border-line bg-raised p-6 shadow-[0_10px_28px_-20px_var(--p-shadow-strong)] transition duration-300 hover:-translate-y-1 hover:border-[color:var(--p-accent)]/40 hover:shadow-[0_22px_44px_-22px_var(--p-shadow-strong)]"
                >
                  <div className="relative flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--p-from)] to-[var(--p-to)] text-white shadow-[0_10px_20px_-10px_var(--p-shadow-strong)] transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-[15px] font-semibold text-fg">{group.category}</h3>
                      <p className="text-xs text-muted">{group.items.length} technologies</p>
                    </div>
                  </div>

                  <ul className="relative mt-5 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="cursor-default rounded-lg border border-[color:var(--p-accent)]/20 bg-raised/80 px-3 py-1.5 text-sm font-medium text-[color:var(--p-text)] transition duration-200 hover:-translate-y-0.5 hover:border-[color:var(--p-accent)]/50 hover:bg-[var(--p-tint)]"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
