export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  technologies: string[];
  category: string;
  year: string;
  role: string;
  highlights: string[];
  color: string;
}

export interface Skill {
  name: string;
  level: number;
}

export interface SkillCategory {
  id: string;
  name: string;
  icon: string;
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
