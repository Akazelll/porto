import { SectionHeading } from "@/components/shared/SectionHeading";
import ScrollReveal from "@/components/shared/ScrollReveal";
import { ProjectCard } from "./ProjectCard";
import { projects } from "../services/projectService";

export function ProjectsCatalog() {
  return (
    <div className="mx-auto w-full max-w-7xl px-6 lg:px-16">
      <ScrollReveal className="max-w-lg">
        <SectionHeading
          eyebrow="Projects"
          title="Everything I've built."
          lead="Full-stack case studies across web apps, ML services, and internal tooling."
        />
      </ScrollReveal>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} priority={i < 3} />
        ))}
      </div>
    </div>
  );
}
