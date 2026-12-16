import { ArrowRight, Maximize2 } from "lucide-react";
import ProjectLinks from "@/components/projects/ProjectLinks";
import type { PortfolioProject } from "@/content/types";
import { projectThemeStyle } from "@/content/types";

/**
 * Project card. Colours come from `project.theme` in content/portfolio.ts,
 * so every project keeps its own identity with the same layout.
 */
export default function ProjectCard({
  project,
  onOpen,
}: {
  project: PortfolioProject;
  onOpen: (project: PortfolioProject) => void;
}) {
  return (
    <article
      style={projectThemeStyle(project.theme)}
      className="project-theme group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-raised shadow-[0_12px_32px_-20px_var(--p-shadow)] transition duration-500 ease-out hover:-translate-y-1 hover:border-[color:var(--p-accent)]/40 hover:shadow-[0_28px_56px_-24px_var(--p-shadow-strong)]"
    >
      {/* Pastel wash behind the top of the card; strengthens on hover */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[55%] bg-gradient-to-b from-[var(--p-tint)] to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100"
      />
      {/* Colour strip along the top edge */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-1 bg-[var(--p-accent)] opacity-70 transition-opacity duration-500 group-hover:opacity-100"
      />

      <div className="relative isolate p-3 pt-4 sm:p-4 sm:pt-5">
        <button
          type="button"
          onClick={() => onOpen(project)}
          aria-label={`View details for ${project.title}`}
          className="relative block w-full rounded-2xl bg-[var(--p-tint)] p-2 text-left ring-1 ring-[color:var(--p-accent)]/15 transition duration-500 group-hover:ring-[color:var(--p-accent)]/30"
        >
          <span className="block aspect-[16/10] overflow-hidden rounded-[0.8rem] bg-surface">
            <img
              src={project.image}
              alt={`${project.title} interface preview`}
              width={1600}
              height={1000}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.05]"
            />
          </span>
          <span className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[color:var(--p-ink)] opacity-0 shadow-sm backdrop-blur transition duration-300 group-hover:opacity-100">
            <Maximize2 className="h-3.5 w-3.5" aria-hidden />
          </span>
        </button>
      </div>

      <div className="relative flex flex-1 flex-col px-5 pb-5 pt-2 sm:px-6 sm:pb-6">
        <div className="flex flex-wrap items-center gap-1.5">
          {project.categories.map((c) => (
            <span
              key={c}
              className="rounded-full bg-[var(--p-tint)] px-2.5 py-0.5 text-[12px] font-medium text-[color:var(--p-text)] ring-1 ring-[color:var(--p-accent)]/15"
            >
              {c}
            </span>
          ))}
        </div>

        <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-fg">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="text-left transition-colors hover:text-[color:var(--p-text)]"
          >
            {project.title}
          </button>
        </h3>

        <p className="mt-2 text-[15px] leading-relaxed text-muted">{project.summary}</p>

        {project.technologies.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-md bg-[var(--p-tint)] px-2 py-1 font-mono text-[11.5px] font-medium text-[color:var(--p-text)]"
              >
                {tech}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 pt-6">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[var(--p-ink)] px-4 text-[13px] font-semibold text-white shadow-[var(--shadow-sm)] transition duration-300 hover:brightness-110"
          >
            View details
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden
            />
          </button>
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}
