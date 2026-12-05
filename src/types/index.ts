export type { Project } from "@/pods/projects/projects.model";

export interface Skill {
  name: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  description: string;
  skills: Skill[];
}

export interface SkillsData {
  categories: SkillCategory[];
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  period: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

export interface Education {
  id: string;
  title: string;
  institution: string;
  location: string;
  period: string;
  type: 'master' | 'degree' | 'technical';
}

export interface Certification {
  id: string;
  title: string;
  institution: string;
  year: string;
}

export interface EducationData {
  education: Education[];
  certifications: Certification[];
}
