"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import ScrollReveal from "@/components/shared/ScrollReveal";
import { InteractiveCard } from "@/components/shared/motion/InteractiveCard";
import type { Experience } from "@/lib/data";

export function ExperienceTimeline({ experiences }: { experiences: Experience[] }) {
  const listRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 0.82", "end 0.48"],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div ref={listRef} className="relative mt-12 sm:mt-16">
      <div
        aria-hidden
        className="absolute bottom-2 left-[7px] top-2 w-px bg-white/10 sm:left-[9px]"
      />
      <motion.div
        aria-hidden
        style={{ scaleY: reduceMotion ? 1 : lineScaleY }}
        className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-gradient-to-b from-primary via-primary/70 to-primary/20 sm:left-[9px]"
      />

      <ol className="space-y-8 sm:space-y-10">
        {experiences.map((exp, index) => (
          <li key={exp.id} className="relative pl-8 sm:pl-12">
            <ScrollReveal variant="scale" delay={index * 0.05}>
              <span
                aria-hidden
                className={
                  exp.current
                    ? "absolute left-[2px] top-7 h-3 w-3 rounded-full bg-primary ring-4 ring-background sm:left-[3px] sm:h-3.5 sm:w-3.5"
                    : "absolute left-[2px] top-7 h-3 w-3 rounded-full border border-white/30 bg-background ring-4 ring-background sm:left-[3px] sm:h-3.5 sm:w-3.5"
                }
              />
            </ScrollReveal>

            <ScrollReveal variant="up" delay={index * 0.06}>
              <InteractiveCard maxTilt={3.2} className="rounded-2xl">
                <article className="glass-card rounded-2xl p-6 sm:p-7">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                          {exp.role}
                        </h3>
                        <span className="rounded-md border border-primary/25 bg-primary/8 px-2.5 py-0.5 font-mono text-[11px] font-medium text-primary">
                          {exp.employmentType}
                        </span>
                      </div>
                      <p className="mt-1 font-mono text-sm text-foreground/85">
                        {exp.company}
                      </p>
                    </div>

                    <div className="font-mono text-xs text-muted-foreground sm:shrink-0 sm:text-right">
                      <p className={exp.current ? "font-medium text-primary" : "text-foreground/80"}>
                        {exp.period}
                      </p>
                      <p className="mt-0.5">{exp.location}</p>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {exp.highlights.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span
                          aria-hidden
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {exp.technologies.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/10 bg-background/60 px-2.5 py-0.5 font-mono text-xs text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              </InteractiveCard>
            </ScrollReveal>
          </li>
        ))}
      </ol>
    </div>
  );
}
