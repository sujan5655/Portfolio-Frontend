import type React from "react";
import type { ColorName } from "./colors";

export type SkillIcon = "code" | "brain" | "server" | "layout" | "database" | "cloud";

export interface ProjectTheme {
  /** Main brand colour, e.g. "#9333EA". */
  accent: string;
  /** Pastel background, e.g. "#F3E8FF". */
  soft: string;
  /** Gradient start and end colours. */
  from: string;
  to: string;
  /** Darker shade used for text and button backgrounds (keeps contrast high). */
  ink: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  /** One or two sentences for the card. */
  summary: string;
  /** Longer text for the details view. */
  description: string;
  features: string[];
  technologies: string[];
  categories: string[];
  theme: ProjectTheme;
  image: string;
  imageIsPlaceholder?: boolean;
  gallery: { src: string; caption?: string }[];
  githubUrl: string;
  liveUrl: string;
}

export interface JourneyEntry {
  title: string;
  period: string;
  place: string;
  description: string;
  highlights: string[];
}

export interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
  description: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  url?: string;
}

export interface PortfolioContent {
  personal: {
    name: string;
    titles: string[];
    location: string;
    availableForWork: boolean;
    headline: string;
    headlineHighlight?: string;
    intro: string;
    avatar: string;
    resumeUrl: string;
    email: string;
    socials: { github: string; linkedin: string };
  };
  about: {
    heading: string;
    paragraphs: string[];
    approach: { title: string; body: string; color: ColorName }[];
    focusAreas: string[];
  };
  skills: { category: string; icon: SkillIcon; color: ColorName; items: string[] }[];
  projectCategories: { name: string; color: ColorName }[];
  projects: PortfolioProject[];
  journey: JourneyEntry[];
  education: EducationEntry[];
  certifications: Certification[];
  seo: { title: string; description: string; ogImage: string };
}

/** True when a string is a usable http(s) or root-relative URL. */
export function hasUrl(value: string | undefined | null): value is string {
  if (!value) return false;
  const v = value.trim();
  return v.startsWith("http://") || v.startsWith("https://") || v.startsWith("/");
}

/** CSS custom properties that carry a project's colours into its components. */
export function projectThemeStyle(theme: ProjectTheme): React.CSSProperties {
  return {
    "--p-accent": theme.accent,
    "--p-soft": theme.soft,
    "--p-from": theme.from,
    "--p-to": theme.to,
    "--p-ink": theme.ink,
  } as React.CSSProperties;
}
