import Link from "next/link";
import type { Project } from "@/lib/data";

export function ProjectAdjacentNav({
  prev,
  next,
}: {
  prev: Project | null;
  next: Project | null;
}) {
  return (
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
  );
}
