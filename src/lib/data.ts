import projectsData from "../../public/projects.json";
import certificatesData from "../../public/certificates.json";

export interface Project {
  id: number;
  slug: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveLink: string;
  repoLink: string;
  role: string;
  context: string;
  keyPoints: string[];
  challenge: string;
  learning: string;
}

export interface Certificate {
  id: number;
  title: string;
  issuer: string;
  image: string;
}

const slugify = (t: string) =>
  t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

export const projects: Project[] = (projectsData as Omit<Project, "slug">[]).map(
  (p) => ({ ...p, slug: slugify(p.title) }),
);

export const certificates = certificatesData as Certificate[];

export const getProjectBySlug = (slug: string) =>
  projects.find((p) => p.slug === slug);

export function getAdjacentProjects(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  if (i === -1) return { prev: null, next: null };
  return {
    prev: projects[(i - 1 + projects.length) % projects.length],
    next: projects[(i + 1) % projects.length],
  };
}
