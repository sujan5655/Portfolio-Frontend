"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import ProjectLinks from "@/components/projects/ProjectLinks";
import type { PortfolioProject } from "@/content/types";
import { projectThemeStyle } from "@/content/types";

/** Full project content, shared by the modal and the /projects/[id] page. */
export default function ProjectDetail({
  project,
  headingId,
  headingLevel = "h2",
}: {
  project: PortfolioProject;
  headingId?: string;
  headingLevel?: "h1" | "h2";
}) {
  const images = [{ src: project.image, caption: undefined as string | undefined }, ...project.gallery];
  const [current, setCurrent] = useState(0);
  const Heading = headingLevel;

  return (
    <div style={projectThemeStyle(project.theme)} className="project-theme">
      <div className="rounded-2xl bg-[var(--p-tint)] p-2 ring-1 ring-[color:var(--p-accent)]/15">
      <div className="overflow-hidden rounded-[0.8rem] bg-surface">
        <img
          src={images[current].src}
          alt={images[current].caption || `${project.title} screenshot ${current + 1}`}
          width={1600}
          height={1000}
          className="aspect-[16/10] w-full object-cover"
        />
      </div>
      </div>

      {images.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Screenshots">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              role="tab"
              aria-selected={i === current}
              aria-label={`Show screenshot ${i + 1}`}
              onClick={() => setCurrent(i)}
              className={`h-14 w-24 shrink-0 overflow-hidden rounded-lg border transition ${
                i === current ? "border-[color:var(--p-accent)] ring-2 ring-[color:var(--p-accent)]/30" : "border-line opacity-60 hover:opacity-100"
              }`}
            >
              <img src={img.src} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}

      <div className="mt-7 flex flex-wrap gap-2 text-[12px] text-subtle">
        {project.categories.map((c) => (
          <span key={c} className="rounded-full bg-[var(--p-tint)] px-2.5 py-0.5 font-medium text-[color:var(--p-text)] ring-1 ring-[color:var(--p-accent)]/15">
            {c}
          </span>
        ))}
      </div>

      <Heading
        id={headingId}
        className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-fg sm:text-3xl"
      >
        {project.title}
      </Heading>

      <p className="mt-4 max-w-[68ch] text-[16px] leading-[1.75] text-muted">
        {project.description}
      </p>

      <div className="mt-8 grid gap-8 sm:grid-cols-[1.3fr_1fr]">
        <div>
          <h3 className="text-sm font-semibold text-[color:var(--p-text)]">Key features</h3>
          <ul className="mt-3 space-y-2.5">
            {project.features.map((f) => (
              <li key={f} className="flex gap-2.5 text-[15px] text-muted">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--p-tint)] text-[color:var(--p-text)]">
                  <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
                </span>
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-[color:var(--p-text)]">Built with</h3>
          {project.technologies.length > 0 ? (
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {project.technologies.map((t) => (
                <li
                  key={t}
                  className="rounded-md bg-[var(--p-tint)] px-2.5 py-1 font-mono text-[12px] font-medium text-[color:var(--p-text)]"
                >
                  {t}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-subtle">Stack details coming soon.</p>
          )}
        </div>
      </div>

      <div className="mt-9 flex flex-wrap items-center gap-3 border-t border-line pt-6">
        <ProjectLinks project={project} size="md" />
      </div>
    </div>
  );
}
