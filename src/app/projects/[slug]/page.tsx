import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";

import { projects, getProjectBySlug, getAdjacentProjects } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { LiquidGlassButton } from "@/components/ui/apple-tahoe-liquid-glass-button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import ScrollReveal from "@/components/shared/ScrollReveal";
import { ParallaxLayer } from "@/components/shared/motion/ParallaxLayer";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: `${project.title} · Raga's Portfolio`,
      description: project.description,
      images: [{ url: project.image, alt: project.title }],
    },
    twitter: { card: "summary_large_image", title: project.title, description: project.description },
  };
}

const hasLink = (l: string) => !!l && l !== "#";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  const { prev, next } = getAdjacentProjects(project.slug);

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-background">
      <Navbar />
      <main id="main" tabIndex={-1} className="mx-auto w-full max-w-6xl flex-grow px-6 py-20 sm:py-28 lg:px-16">
        <Link
          href="/projects"
          className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground transition hover:text-primary motion-reduce:transition-none"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition group-hover:-translate-x-1 motion-reduce:transition-none" />
          All Projects
        </Link>

        <ScrollReveal>
          <p className="mt-8 font-mono text-xs font-medium uppercase tracking-[0.25em] text-primary">
            Project
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-3 font-mono text-sm text-muted-foreground">{project.role}</p>
        </ScrollReveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-3 lg:gap-12">
          <ScrollReveal variant="scale" className="lg:col-span-2">
            <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/10">
              <ParallaxLayer yRange={[-14, 14]} scaleRange={[1.08, 1.08]} className="h-full w-full">
                <Image
                  src={project.image}
                  alt={`Screenshot of ${project.title}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 66vw"
                  className="object-cover"
                />
              </ParallaxLayer>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="right" delay={0.08} className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {hasLink(project.liveLink) || hasLink(project.repoLink) ? (
                <div className="glass-card rounded-2xl p-5">
                  <p className="font-mono text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
                    Links
                  </p>
                  <div className="mt-4 flex flex-col gap-2.5">
                    {hasLink(project.liveLink) && (
                      <LiquidGlassButton
                        asChild
                        interactive
                        material="regular"
                        appearance="dark"
                        className="w-full justify-start rounded-xl px-4 py-3 text-sm font-semibold text-primary border border-primary/30 hover:border-primary/60 shadow-[0_4px_20px_rgba(0,229,255,0.12)]"
                      >
                        <Link href={project.liveLink} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="mr-2 h-4 w-4" />
                          View Live Project
                        </Link>
                      </LiquidGlassButton>
                    )}
                    {hasLink(project.repoLink) && (
                      <Link href={project.repoLink} target="_blank" rel="noopener noreferrer">
                        <Button
                          variant="outline"
                          className="w-full justify-start rounded-xl border-white/10 bg-background/40 hover:border-primary/40 hover:bg-primary/8 hover:text-primary"
                        >
                          <Github className="mr-2 h-4 w-4" />
                          View Code
                        </Button>
                      </Link>
                    )}
                  </div>
                </div>
              ) : null}

              <div className="glass-card-subtle rounded-2xl p-5">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
                  Technologies
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-primary/25 bg-primary/8 px-2.5 py-1 font-mono text-xs text-primary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal variant="up" className="mt-12">
          <div className="glass-card rounded-2xl p-7 sm:p-9">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
              The Problem
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {project.context}
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal className="mt-6">
          <div className="glass-card rounded-2xl p-7 sm:p-9">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
              What I Built
            </p>
            <ul className="mt-4 space-y-2.5">
              {project.keyPoints.map((point) => (
                <li key={point} className="flex gap-3 text-base leading-relaxed text-muted-foreground">
                  <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <ScrollReveal variant="left">
            <div className="glass-card-subtle h-full rounded-2xl p-7 sm:p-9">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
                Challenge
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                {project.challenge}
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal variant="right" delay={0.05}>
            <div className="glass-card-subtle h-full rounded-2xl p-7 sm:p-9">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
                Result & Learning
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                {project.learning}
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* prev / next loop — feeds the micro-goal (one detail → easy second) */}
        <nav className="mt-16 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-2">
          {prev && (
            <Link
              href={`/projects/${prev.slug}`}
              className="glass-card-subtle group flex flex-col rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <span className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
                ← Previous
              </span>
              <span className="mt-1 font-display text-lg font-semibold text-foreground transition-colors group-hover:text-primary motion-reduce:transition-none">
                {prev.title}
              </span>
            </Link>
          )}
          {next && (
            <Link
              href={`/projects/${next.slug}`}
              className="glass-card-subtle group flex flex-col items-end rounded-2xl p-5 text-right transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:col-start-2 sm:row-start-1"
            >
              <span className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
                Next →
              </span>
              <span className="mt-1 font-display text-lg font-semibold text-foreground transition-colors group-hover:text-primary motion-reduce:transition-none">
                {next.title}
              </span>
            </Link>
          )}
        </nav>
      </main>
      <Footer />
    </div>
  );
}
