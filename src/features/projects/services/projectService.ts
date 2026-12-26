import projectsData from "../../../../public/projects.json";
import type { Project } from "../types";
import { slugify } from "../utils/slugify";

export const projects: Project[] = (projectsData as Omit<Project, "slug">[]).map(
  (p) => ({ ...p, slug: slugify(p.title) }),
);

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
