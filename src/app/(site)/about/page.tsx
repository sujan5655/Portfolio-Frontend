import type { Metadata } from "next";
import AboutSection from "@/components/sections/AboutSection";
import NextPageLink from "@/components/ui/NextPageLink";

export const metadata: Metadata = {
  title: "About",
  description: "Background, approach and focus areas: AI agents, LLMs, Python and full-stack development.",
};

export default function AboutPage() {
  return (
    <>
      <AboutSection headingAs="h1" />
      <NextPageLink href="/skills" label="Skills" hint="See the tools I build with" />
    </>
  );
}
