import type { Metadata } from "next";
import SkillsSection from "@/components/sections/SkillsSection";
import NextPageLink from "@/components/ui/NextPageLink";

export const metadata: Metadata = {
  title: "Skills",
  description: "Languages, AI/ML frameworks, backend, frontend and DevOps tools I use.",
};

export default function SkillsPage() {
  return (
    <>
      <SkillsSection headingAs="h1" />
      <NextPageLink href="/projects" label="Projects" hint="See what I've built with them" />
    </>
  );
}
