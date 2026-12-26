import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "../services/projectService";
import ScrollReveal from "@/components/shared/ScrollReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ProjectCoverflow } from "./ProjectCoverflow";

export function ProjectPage() {
  return (
    <section id="projects" className="py-24 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-16">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Projects"
              title="Featured work."
              lead="Case studies: the problem, the process, the stack, the result."
            />
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 font-mono text-sm text-primary hover:underline"
            >
              All projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
            </Link>
          </ScrollReveal>
        </div>

        <ProjectCoverflow projects={projects} />
      </div>
    </section>
  );
}
