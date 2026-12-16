import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import ProjectDetail from "@/components/projects/ProjectDetail";
import { portfolio } from "@/content/portfolio";
import { projectThemeStyle } from "@/content/types";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

function findProject(slug: string) {
  return portfolio.projects.find((p) => p.id === slug) ?? null;
}

export function generateStaticParams() {
  return portfolio.projects.map((p) => ({ slug: p.id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) return { title: "Project not found" };

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      type: "article",
      images: [{ url: project.image, width: 1600, height: 1000, alt: project.title }],
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) notFound();

  const index = portfolio.projects.indexOf(project);
  const next = portfolio.projects[(index + 1) % portfolio.projects.length];

  return (
      <div
        style={projectThemeStyle(project.theme)}
        className="project-theme relative flex-1 bg-[linear-gradient(180deg,var(--p-tint)_0,var(--base)_520px)]"
      >
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-1.5 bg-[var(--p-accent)]"
        />
        <div className="mx-auto w-full max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[color:var(--p-text)] transition hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          All projects
        </Link>

        <div className="mt-8">
          <ProjectDetail project={project} headingLevel="h1" />
        </div>

        {next && next.id !== project.id && (
          <Link
            href={`/projects/${next.id}`}
            style={projectThemeStyle(next.theme)}
            className="project-theme group mt-16 flex items-center justify-between gap-6 rounded-2xl border border-line bg-raised bg-[linear-gradient(90deg,var(--p-tint),var(--raised)_70%)] p-5 transition hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-20px_var(--p-shadow-strong)]"
          >
            <div>
              <p className="text-[13px] text-subtle">Next project</p>
              <p className="mt-0.5 text-lg font-semibold text-fg group-hover:text-[color:var(--p-text)]">
                {next.title}
              </p>
            </div>
            <img
              src={next.image}
              alt=""
              className="hidden h-16 w-28 rounded-lg border border-line object-cover sm:block"
            />
          </Link>
        )}
        </div>
      </div>
  );
}
