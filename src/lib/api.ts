import { Education, Experience, Profile, Project, Skill } from "@/types/portfolio";

function getServerApiBaseUrl(): string {
  return (
    process.env.API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    "http://localhost:4000"
  );
}

async function fetchPublicJson<T>(path: string, fallback: T): Promise<T> {
  try {
    const response = await fetch(`${getServerApiBaseUrl()}${path}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return fallback;
    }

    return (await response.json()) as T;
  } catch {
    return fallback;
  }
}

export async function getPortfolioData() {
  const [profileRes, projectsRes, skillsRes, experienceRes, educationRes] =
    await Promise.all([
      fetchPublicJson<{ profile: Profile | null }>("/api/profile", { profile: null }),
      fetchPublicJson<{ projects: Project[] }>("/api/projects", { projects: [] }),
      fetchPublicJson<{ skills: Skill[] }>("/api/skills", { skills: [] }),
      fetchPublicJson<{ experiences: Experience[] }>("/api/experience", {
        experiences: [],
      }),
      fetchPublicJson<{ education: Education[] }>("/api/education", {
        education: [],
      }),
    ]);

  return {
    profile: profileRes.profile,
    projects: projectsRes.projects,
    skills: skillsRes.skills,
    experiences: experienceRes.experiences,
    education: educationRes.education,
  };
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const res = await fetchPublicJson<{ project: Project | null }>(
    `/api/projects/${encodeURIComponent(slug)}`,
    { project: null }
  );
  return res.project;
}
