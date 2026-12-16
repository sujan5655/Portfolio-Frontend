import { Award, ExternalLink, GraduationCap } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import SectionHeading from "@/components/ui/SectionHeading";
import { portfolio } from "@/content/portfolio";
import { hasUrl } from "@/content/types";

export default function EducationSection({ headingAs = "h2" }: { headingAs?: "h1" | "h2" } = {}) {
  const { education, certifications } = portfolio;

  return (
    <section id="education" aria-labelledby="education-title" className="relative overflow-hidden border-t border-line bg-gradient-to-b from-raised to-butter/60">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
      <SectionHeading as={headingAs} id="education" title="Education & certifications" />

      <div
        className={`mt-12 grid gap-6 ${certifications.length > 0 ? "lg:grid-cols-2" : "max-w-3xl"}`}
      >
        <FadeIn className="space-y-4">
          {education.map((edu) => (
            <article
              key={edu.degree + edu.institution}
              className="relative overflow-hidden rounded-2xl border border-line bg-raised p-6 shadow-[0_14px_32px_-20px_rgba(29,38,33,0.28)] transition duration-300 hover:-translate-y-0.5 sm:p-7"
            >
              <span aria-hidden className="absolute inset-y-0 left-0 w-1 bg-accent" />
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-fg shadow-[0_10px_20px_-10px_rgba(29,38,33,0.28)]">
                  <GraduationCap className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-fg">{edu.degree}</h3>
                  {(edu.institution || edu.period) && (
                    <p className="mt-0.5 text-sm text-muted">
                      {edu.institution}
                      {edu.institution && edu.period && ", "}
                      {edu.period}
                    </p>
                  )}
                  {edu.description && (
                    <p className="mt-3 text-[15px] leading-relaxed text-muted">{edu.description}</p>
                  )}
                </div>
              </div>
            </article>
          ))}
        </FadeIn>

        {certifications.length > 0 && (
          <FadeIn delay={0.06}>
            <ul className="divide-y divide-line rounded-2xl border border-line bg-raised shadow-[var(--shadow-sm)]">
              {certifications.map((cert) => (
                <li key={cert.name} className="flex items-center gap-4 p-5">
                  <Award className="h-5 w-5 shrink-0 text-ochre" aria-hidden />
                  <div className="flex-1">
                    <p className="font-medium text-fg">{cert.name}</p>
                    <p className="text-sm text-muted">
                      {cert.issuer}
                      {cert.year && `, ${cert.year}`}
                    </p>
                  </div>
                  {hasUrl(cert.url) && (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Verify ${cert.name}`}
                      className="text-muted transition hover:text-fg"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </FadeIn>
        )}
      </div>
      </div>
    </section>
  );
}
