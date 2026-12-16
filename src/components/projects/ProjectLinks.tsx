import { ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import type { PortfolioProject } from "@/content/types";
import { hasUrl } from "@/content/types";

/**
 * GitHub + live demo links for a project. A link renders only when its URL is
 * set in content/portfolio.ts; otherwise a quiet "coming soon" label shows.
 */
export default function ProjectLinks({
  project,
  size = "sm",
}: {
  project: PortfolioProject;
  size?: "sm" | "md";
}) {
  const pad = size === "md" ? "h-10 px-4 text-sm" : "h-8 px-3 text-[13px]";
  const hasCode = hasUrl(project.githubUrl);
  const hasLive = hasUrl(project.liveUrl);

  return (
    <>
      {hasLive ? (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open live demo of ${project.title} in a new tab`}
          className={`inline-flex items-center gap-1.5 rounded-full bg-[var(--p-ink,var(--accent))] font-semibold text-white shadow-[0_8px_18px_-8px_var(--p-shadow-strong,transparent)] transition hover:brightness-105 ${pad}`}
        >
          <ExternalLink className="h-3.5 w-3.5" aria-hidden />
          Live demo
        </a>
      ) : (
        <span className={`inline-flex items-center text-subtle ${pad} px-0`}>
          Demo coming soon
        </span>
      )}

      {hasCode ? (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${project.title} source code on GitHub`}
          className={`inline-flex items-center gap-1.5 rounded-full border border-line bg-raised text-fg transition hover:border-[color:var(--p-accent,var(--accent))] hover:text-[color:var(--p-text,var(--accent))] ${pad}`}
        >
          <GitHubIcon className="h-3.5 w-3.5" />
          Code
        </a>
      ) : (
        <span className={`inline-flex items-center text-subtle ${pad} px-0`}>
          Code coming soon
        </span>
      )}
    </>
  );
}
