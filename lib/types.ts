export interface Profile {
  _id: string;
  name: string;
  title: string;
  bio: string;
  email: string;
  location: string;
  linkedin: string;
  github: string;
  website: string;
  avatar: string;
  createdAt: string;
  updatedAt: string;
}

export interface Project {
  _id: string;
  title: string;
  description: string;
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
  image?: string;
  featured?: boolean;
}

export interface Certification {
  _id: string;
  name: string;
  issuer: string;
  date: string;
  credentialId?: string;
  credentialUrl?: string;
}

export interface Skill {
  _id: string;
  name: string;
  category: string;
}

export interface Experience {
  _id: string;
  role: string;
  company: string;
  location?: string;
  start: string;
  end?: string;
  current?: boolean;
  description: string;
  highlights?: string[];
}

export interface PortfolioData {
  profile: Profile;
  projects: Project[];
  certifications: Certification[];
  skills: Skill[];
  experience: Experience[];
}