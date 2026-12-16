import Link from "next/link";
import { ArrowUpRight, Briefcase, Cpu, FolderGit2, User } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import { colorThemes, type ColorName } from "@/content/colors";
import { portfolio } from "@/content/portfolio";
import { projectThemeStyle } from "@/content/types";

/** Home page shortcuts to the other pages, each with its own colour. */
export default function ExploreSection() {
  const { about, skills, projects, journey } = portfolio;
  const techCount = skills.reduce((n, g) => n + g.items.length, 0);

  const links: {
    href: string;
    title: string;
    body: string;
    meta: string;
    color: ColorName;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      href: "/about",
      title: "About me",
      body: about.approach.map((a) => a.title).join(", ") + ".",
      meta: `${about.focusAreas.length} focus areas`,
      color: "pine",
      icon: User,
    },
    {
      href: "/skills",
      title: "Skills",
      body: "Python, LangGraph, MCP, FastAPI, Node.js, Next.js and the tools around them.",
      meta: `${techCount} technologies`,
      color: "lake",
      icon: Cpu,
    },
    {
      href: "/projects",
      title: "Projects",
      body: "AI agents, automation workflows and full-stack systems.",
      meta: `${projects.length} projects`,
      color: "clay",
      icon: FolderGit2,
    },
    {
      href: "/experience",
      title: "Experience",
      body: "My development journey, education and certifications.",
      meta: `${journey.length} stages`,
      color: "ochre",
      icon: Briefcase,
    },
  ];

  return (
    <section aria-label="Explore the portfolio" className="relative">
      <div className="mx-auto max-w-6xl px-5 pb-8 sm:px-8">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {links.map((link, i) => {
            const Icon = link.icon;
            return (
              <FadeIn key={link.href} delay={i * 0.05}>
                <li className="h-full list-none">
                  <Link
                    href={link.href}
                    style={projectThemeStyle(colorThemes[link.color])}
                    className="color-theme group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-[var(--p-tint)] to-raised p-5 shadow-[0_10px_28px_-20px_var(--p-shadow-strong)] transition duration-300 hover:-translate-y-1 hover:border-[color:var(--p-accent)]/40 hover:shadow-[0_22px_44px_-22px_var(--p-shadow-strong)]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--p-from)] to-[var(--p-to)] text-white shadow-[0_10px_20px_-10px_var(--p-shadow-strong)]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <ArrowUpRight
                        className="h-5 w-5 text-[color:var(--p-text)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden
                      />
                    </div>
                    <p className="mt-4 text-lg font-semibold text-fg">{link.title}</p>
                    <p className="mt-1 flex-1 text-sm leading-relaxed text-muted">{link.body}</p>
                    <p className="mt-4 text-xs font-semibold text-[color:var(--p-text)]">{link.meta}</p>
                  </Link>
                </li>
              </FadeIn>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
