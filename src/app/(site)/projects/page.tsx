import type { Metadata } from "next";
import ProjectsSection from "@/components/sections/ProjectsSection";
import NextPageLink from "@/components/ui/NextPageLink";

export const metadata: Metadata = {
  title: "Projects",
  description: "AI agents, automation workflows and full-stack systems, with features, stack and links.",
};

export default function ProjectsPage() {
  return (
    <>
      <ProjectsSection headingAs="h1" />
      <NextPageLink href="/experience" label="Experience" hint="How my work has grown" />
    </>
  );
}
