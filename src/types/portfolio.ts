export interface User {
  id: string;
  email: string;
  name: string;
  role: string;
}

export interface Profile {
  id: string;
  fullName: string;
  title: string;
  tagline: string;
  bio: string;
  aboutText: string;
  interests: string[];
  avatarUrl: string | null;
  email: string | null;
  location: string | null;
  githubUrl: string | null;
  linkedinUrl: string | null;
  twitterUrl: string | null;
  resumeUrl: string | null;
  availableForWork: boolean;
  updatedAt: string;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  proficiency: string | null;
  sortOrder: number;
  createdAt: string;
}

export interface ProjectTechnology {
  id: string;
  name: string;
  projectId: string;
  skillId: string | null;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  imageUrl: string | null;
  githubUrl: string | null;
  liveUrl: string | null;
  featured: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
  technologies: ProjectTechnology[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string | null;
  startDate: string | null;
  endDate: string | null;
  isCurrent: boolean;
  description: string;
  highlights: string[];
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string | null;
  startDate: string | null;
  endDate: string | null;
  description: string | null;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string | null;
  message: string;
  isRead: boolean;
  createdAt: string;
}
