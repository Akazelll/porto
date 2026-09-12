import projectsData from "../../public/projects.json";
import certificatesData from "../../public/certificates.json";

export interface Project {
  id: number;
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

export const projects = projectsData as Project[];
export const certificates = certificatesData as Certificate[];

export const getProjectById = (id: number) =>
  projects.find((p) => p.id === id);
