import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  lead,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: string;
  className?: string;
}) {
  return (
    <div className={cn("max-w-lg", className)}>
      <p className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-primary">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      {lead && (
        <p className="mt-3 text-base text-muted-foreground">{lead}</p>
      )}
    </div>
  );
}
