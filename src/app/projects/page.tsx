import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/shared/SectionHeading";
import ScrollReveal from "@/components/shared/ScrollReveal";
import { JsonLd } from "@/components/shared/JsonLd";
import { ProjectCard } from "@/components/features/projects/ProjectCard";
import { projects } from "@/lib/data";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Projects",
  description: "Selected web, ML, and systems projects by Adam Raga (Akazelll): full-stack case studies.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-background">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ])}
      />
      <Navbar />
      <main id="main" tabIndex={-1} className="flex-grow py-24 sm:py-32">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-16">
          <ScrollReveal className="max-w-lg">
            <SectionHeading
              eyebrow="Projects"
              title="Every thing I've built."
              lead="Full-stack case studies across web apps, ML services, and internal tooling."
            />
          </ScrollReveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={i}
                priority={i < 3}
              />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
