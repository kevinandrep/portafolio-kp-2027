export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  category: string;
  year: string;
  role: string;
  highlights: string[];
  outcome: string;
  preview: string;
  featured: boolean;
  githubUrl: string;
  demoUrl: string;
  linksArePlaceholders: boolean;
}
