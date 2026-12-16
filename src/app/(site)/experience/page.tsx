import type { Metadata } from "next";
import EducationSection from "@/components/sections/EducationSection";
import JourneySection from "@/components/sections/JourneySection";
import NextPageLink from "@/components/ui/NextPageLink";

export const metadata: Metadata = {
  title: "Experience",
  description: "Development journey, education and certifications.",
};

export default function ExperiencePage() {
  return (
    <>
      <JourneySection headingAs="h1" />
      <EducationSection />
      <NextPageLink href="/contact" label="Contact" hint="Let's work together" />
    </>
  );
}
