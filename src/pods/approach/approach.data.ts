import type { Technology } from "@/components/visuals/technology-logo";

interface ApproachPhase {
  label: string;
  technologies: Technology[];
}

export const approachPhases: ApproachPhase[] = [
  { label: "Diseñar", technologies: ["figma", "html5", "css3"] },
  { label: "Construir", technologies: ["react", "vue", "angular", "astro", "typescript"] },
  { label: "Conectar", technologies: ["nextjs", "express", "prisma", "postgresql"] },
  { label: "Desplegar", technologies: ["vercel", "docker", "hostinger"] },
];
