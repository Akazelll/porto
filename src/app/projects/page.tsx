import type { Metadata } from "next";
import { ProjectsCatalog } from "@/features/projects";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { JsonLd } from "@/components/shared/JsonLd";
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
        <ProjectsCatalog />
      </main>
      <Footer />
    </div>
  );
}
