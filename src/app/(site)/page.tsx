import ContactCta from "@/components/sections/ContactCta";
import ExploreSection from "@/components/sections/ExploreSection";
import HeroSection from "@/components/sections/HeroSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import { portfolio } from "@/content/portfolio";
import { hasUrl } from "@/content/types";

// Home: introduction, shortcuts to each page, featured projects and a contact prompt.
// All content comes from src/content/portfolio.ts.
export default function HomePage() {
  const { personal, seo } = portfolio;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: personal.name,
    jobTitle: personal.titles.join(", "),
    description: seo.description,
    url: siteUrl,
    ...(personal.email ? { email: `mailto:${personal.email}` } : {}),
    sameAs: [personal.socials.github, personal.socials.linkedin].filter((u) => hasUrl(u)),
  };

  return (
    <>
      <HeroSection />
      <ExploreSection />
      <ProjectsSection
        limit={3}
        showFilters={false}
        showViewAll
        title="Featured projects"
        lead="A few recent builds. Open one for features, stack and links, or see them all on the projects page."
      />
      <div className="pt-24">
        <ContactCta />
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
