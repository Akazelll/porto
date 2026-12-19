import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data";
import ScrollReveal from "@/components/shared/ScrollReveal";
import { InteractiveCard } from "@/components/shared/motion/InteractiveCard";

export function ProjectCard({
  project,
  index = 0,
  priority = false,
}: {
  project: Project;
  index?: number;
  priority?: boolean;
}) {
  return (
    <ScrollReveal variant="scale" delay={index * 0.05}>
      <InteractiveCard maxTilt={5} className="h-full rounded-2xl">
        <Link
          href={`/projects/${project.slug}`}
          data-cursor="VIEW"
          className="glass-card group block h-full overflow-hidden rounded-2xl transition-colors duration-300 hover:!border-primary/40 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.26),0_14px_36px_-10px_rgba(0,0,0,0.55)] focus-visible:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 motion-reduce:transition-none"
        >
          <div className="relative aspect-[16/10] overflow-hidden">
            <Image
              src={project.image}
              alt={`${project.title} screenshot`}
              fill
              priority={priority}
              sizes="(max-width: 640px) 90vw, (max-width: 1280px) 45vw, 38vw"
              className="object-cover transition duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          </div>
          <div className="p-5 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-lg font-bold tracking-tight text-foreground transition-colors duration-300 group-hover:text-primary motion-reduce:transition-none">
                {project.title}
              </h3>
              <ArrowUpRight className="mt-0.5 h-5 w-5 shrink-0 -translate-x-1 text-primary opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 motion-reduce:translate-x-0 motion-reduce:opacity-100 motion-reduce:transition-none" />
            </div>
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
              {project.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.technologies.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/10 bg-background/60 px-2 py-0.5 font-mono text-xs text-muted-foreground"
                >
                  {tech}
                </span>
              ))}
              {project.technologies.length > 3 && (
                <span className="rounded-md border border-white/10 bg-background/60 px-2 py-0.5 font-mono text-xs text-muted-foreground">
                  +{project.technologies.length - 3}
                </span>
              )}
            </div>
          </div>
        </Link>
      </InteractiveCard>
    </ScrollReveal>
  );
}
