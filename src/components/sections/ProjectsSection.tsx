"use client";

import { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import ProjectCard from "@/components/projects/ProjectCard";
import ProjectModal from "@/components/projects/ProjectModal";
import SectionHeading from "@/components/ui/SectionHeading";
import { portfolio } from "@/content/portfolio";
import { colorThemes, type ColorName } from "@/content/colors";
import type { PortfolioProject } from "@/content/types";
import { projectThemeStyle } from "@/content/types";

const ALL = "All";

interface ProjectsSectionProps {
  headingAs?: "h1" | "h2";
  /** Show only the first N projects (used on the home page). */
  limit?: number;
  showFilters?: boolean;
  title?: string;
  lead?: string;
  /** Adds a "View all projects" link under the grid. */
  showViewAll?: boolean;
}

export default function ProjectsSection({
  headingAs = "h2",
  limit,
  showFilters = true,
  title = "Selected projects",
  lead = "AI agents, automation workflows and full-stack systems I have designed and built. Open any project for features, stack and links.",
  showViewAll = false,
}: ProjectsSectionProps = {}) {
  const { projectCategories } = portfolio;
  const projects = limit ? portfolio.projects.slice(0, limit) : portfolio.projects;
  const [filter, setFilter] = useState(ALL);
  const [selected, setSelected] = useState<PortfolioProject | null>(null);
  const reduce = useReducedMotion();

  const filters = useMemo(
    () =>
      [{ name: ALL, color: "stone" as ColorName }, ...projectCategories].map(({ name, color }) => ({
        name,
        color,
        count:
          name === ALL
            ? projects.length
            : projects.filter((p) => p.categories.includes(name)).length,
      })),
    [projects, projectCategories]
  );

  const visible =
    filter === ALL ? projects : projects.filter((p) => p.categories.includes(filter));

  const close = useCallback(() => setSelected(null), []);

  return (
    <section id="projects" aria-labelledby="projects-title" className="border-y border-line bg-raised">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading as={headingAs} id="projects" title={title} lead={lead} />

        {showFilters && (
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex w-fit flex-wrap gap-1.5 rounded-3xl border border-line bg-raised p-1.5 shadow-[var(--shadow-sm)] sm:rounded-full lg:shrink-0 lg:flex-nowrap"
        >
          {filters.map((f) => (
            <button
              key={f.name}
              type="button"
              onClick={() => setFilter(f.name)}
              aria-pressed={filter === f.name}
              style={projectThemeStyle(colorThemes[f.color])}
              className={`color-theme relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                filter === f.name
                  ? "text-white"
                  : "text-[color:var(--p-text)] hover:bg-[var(--p-tint)]"
              }`}
            >
              {filter === f.name && (
                <motion.span
                  layoutId="project-filter"
                  className="absolute inset-0 rounded-full bg-[var(--p-ink)] shadow-[0_8px_18px_-8px_var(--p-shadow-strong)]"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <span className="relative">
                {f.name}
                <span className="ml-1.5 text-[11px] opacity-60">{f.count}</span>
              </span>
            </button>
          ))}
        </div>
        )}
      </div>

      <motion.ul layout={!reduce} className={`mt-14 grid gap-7 md:grid-cols-2 ${limit === 3 ? "lg:grid-cols-3" : ""}`}>
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project) => (
            <motion.li
              key={project.id}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25 }}
            >
              <ProjectCard project={project} onOpen={setSelected} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {showViewAll && (
        <div className="mt-14 flex justify-center">
          <Link
            href="/projects"
            className="group inline-flex h-11 items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-accent-fg shadow-[0_12px_28px_-12px_rgba(29,38,33,0.28)] transition hover:-translate-y-0.5"
          >
            View all {portfolio.projects.length} projects
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
      )}

      <ProjectModal project={selected} onClose={close} />
      </div>
    </section>
  );
}
