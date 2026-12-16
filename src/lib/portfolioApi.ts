import { api } from "@/lib/axios";
import {
  ContactMessage,
  Education,
  Experience,
  Profile,
  Project,
  Skill,
  User,
} from "@/types/portfolio";

export interface ProfilePayload {
  fullName: string;
  title: string;
  tagline: string;
  bio: string;
  aboutText: string;
  interests: string[];
  avatarUrl?: string | null;
  email?: string | null;
  location?: string | null;
  githubUrl?: string | null;
  linkedinUrl?: string | null;
  twitterUrl?: string | null;
  resumeUrl?: string | null;
  availableForWork: boolean;
}

export interface ProjectPayload {
  title: string;
  slug?: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  imageUrl?: string | null;
  githubUrl?: string | null;
  liveUrl?: string | null;
  featured: boolean;
  sortOrder: number;
  technologies: string[];
}

export interface SkillPayload {
  name: string;
  category: string;
  proficiency?: string | null;
  sortOrder: number;
}

export interface ExperiencePayload {
  role: string;
  company: string;
  location?: string | null;
  startDate?: string | null;
  endDate?: string | null;
  isCurrent: boolean;
  description: string;
  highlights: string[];
  sortOrder: number;
}

export interface EducationPayload {
  institution: string;
  degree: string;
  field?: string | null;
  startDate?: string | null;
  endDate?: string | null;
  description?: string | null;
  sortOrder: number;
}

// Auth
export async function loginAdmin(email: string, password: string) {
  const res = await api.post<{ accessToken: string; user: User }>("/auth/login", {
    email,
    password,
  });
  return res.data;
}

export async function refreshSession() {
  const res = await api.post<{ accessToken: string; user: User }>("/auth/refresh");
  return res.data;
}

export async function logoutAdmin() {
  await api.post("/auth/logout");
}

// Profile
export async function fetchProfile() {
  const res = await api.get<{ profile: Profile | null }>("/profile");
  return res.data.profile;
}

export async function updateProfile(payload: ProfilePayload) {
  const res = await api.put<{ profile: Profile }>("/profile", payload);
  return res.data.profile;
}

// Projects
export async function fetchProjects() {
  const res = await api.get<{ projects: Project[] }>("/projects");
  return res.data.projects;
}

export async function createProject(payload: ProjectPayload) {
  const res = await api.post<{ project: Project }>("/projects", payload);
  return res.data.project;
}

export async function updateProject(id: string, payload: ProjectPayload) {
  const res = await api.put<{ project: Project }>(`/projects/${id}`, payload);
  return res.data.project;
}

export async function deleteProject(id: string) {
  await api.delete(`/projects/${id}`);
}

// Skills
export async function fetchSkills() {
  const res = await api.get<{ skills: Skill[] }>("/skills");
  return res.data.skills;
}

export async function createSkill(payload: SkillPayload) {
  const res = await api.post<{ skill: Skill }>("/skills", payload);
  return res.data.skill;
}

export async function updateSkill(id: string, payload: SkillPayload) {
  const res = await api.put<{ skill: Skill }>(`/skills/${id}`, payload);
  return res.data.skill;
}

export async function deleteSkill(id: string) {
  await api.delete(`/skills/${id}`);
}

// Experience & Education
export async function fetchExperiences() {
  const res = await api.get<{ experiences: Experience[] }>("/experience");
  return res.data.experiences;
}

export async function createExperience(payload: ExperiencePayload) {
  const res = await api.post<{ experience: Experience }>("/experience", payload);
  return res.data.experience;
}

export async function updateExperience(id: string, payload: ExperiencePayload) {
  const res = await api.put<{ experience: Experience }>(
    `/experience/${id}`,
    payload
  );
  return res.data.experience;
}

export async function deleteExperience(id: string) {
  await api.delete(`/experience/${id}`);
}

export async function fetchEducation() {
  const res = await api.get<{ education: Education[] }>("/education");
  return res.data.education;
}

export async function createEducation(payload: EducationPayload) {
  const res = await api.post<{ education: Education }>("/education", payload);
  return res.data.education;
}

export async function updateEducation(id: string, payload: EducationPayload) {
  const res = await api.put<{ education: Education }>(
    `/education/${id}`,
    payload
  );
  return res.data.education;
}

export async function deleteEducation(id: string) {
  await api.delete(`/education/${id}`);
}

// Contact
export async function submitContactMessage(payload: {
  name: string;
  email: string;
  subject?: string;
  message: string;
}) {
  const res = await api.post<{ message: { id: string } }>("/contact", payload);
  return res.data.message;
}

export async function fetchContactMessages() {
  const res = await api.get<{ messages: ContactMessage[] }>("/contact");
  return res.data.messages;
}

export async function markContactMessageRead(id: string, isRead: boolean) {
  const res = await api.patch<{ message: ContactMessage }>(
    `/contact/${id}/read`,
    { isRead }
  );
  return res.data.message;
}

export async function deleteContactMessage(id: string) {
  await api.delete(`/contact/${id}`);
}

export async function uploadImage(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("image", file);
  const res = await api.post<{ url: string }>("/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data.url;
}
