"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import ScrollReveal from "@/components/shared/ScrollReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { cn } from "@/lib/utils";

const TechStack3D = dynamic(() => import("./TechStack3D"), {
  ssr: false,
  loading: () => null,
});

const layers = [
  { label: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
  { label: "Backend", items: ["Node.js", "Express", "Laravel", "REST API"] },
  { label: "Database", items: ["MySQL", "PostgreSQL"] },
  { label: "Tools", items: ["Git", "Vercel", "Figma", "Postman"] },
];

export function SkillsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState<number | null>(null);
  // three.js chunk only mounts on lg+ — keeps it off the mobile bundle path
  const [isLg, setIsLg] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    setIsLg(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsLg(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      setProgress(1);
      return;
    }
    if (!isLg) return;
    let rafId = 0;
    let ticking = false;
    const measure = () => {
      ticking = false;
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw = (vh - rect.top) / (vh + rect.height);
      const next = Math.round(Math.min(1, Math.max(0, raw * 2)) * 100) / 100;
      setProgress((prev) => (prev === next ? prev : next));
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      rafId = requestAnimationFrame(measure);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    measure();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, [reduceMotion, isLg]);

  return (
    <section id="skills" ref={sectionRef} className="relative py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 bg-card/40" />

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-16">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Skills & Expertise"
            title={
              <>
                What I work with,{" "}
                <span className="text-primary">layer by layer.</span>
              </>
            }
            lead="Hover a row: the architecture model mirrors it. Drag or press arrow keys to explore it your own way."
          />
        </ScrollReveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-center lg:gap-16">
          {/* numbered list */}
          <div>
            {layers.map((layer, i) => {
              const isSelected = active === i;
              return (
                <ScrollReveal key={layer.label} variant="left" delay={i * 0.05}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onMouseLeave={() => setActive(null)}
                    onFocus={() => setActive(i)}
                    onBlur={() => setActive(null)}
                    aria-pressed={isSelected}
                    className="relative w-full border-t border-white/10 py-6 pl-3 text-left last:border-b focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/60"
                  >
                    {isSelected && !reduceMotion && (
                      <motion.span
                        layoutId="skill-active-rail"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute bottom-4 left-0 top-4 w-[3px] rounded-full bg-primary"
                      />
                    )}
                    <div className="flex items-baseline gap-5">
                      <span
                        className={cn(
                          "font-mono text-sm transition-colors duration-300 motion-reduce:transition-none",
                          isSelected ? "text-primary" : "text-muted-foreground"
                        )}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3
                        className={cn(
                          "font-display text-2xl font-bold tracking-tight transition-colors duration-300 motion-reduce:transition-none sm:text-3xl",
                          isSelected ? "text-primary" : "text-foreground"
                        )}
                      >
                        {layer.label}
                      </h3>
                    </div>
                    <div
                      className={cn(
                        "mt-3 flex flex-wrap gap-2 pl-9 transition-opacity duration-300 motion-reduce:transition-none",
                        active !== null && !isSelected ? "opacity-30" : "opacity-100"
                      )}
                    >
                      {layer.items.map((item) => (
                        <motion.span
                          key={item}
                          animate={
                            !reduceMotion && isSelected
                              ? { y: -2, scale: 1.03 }
                              : { y: 0, scale: 1 }
                          }
                          transition={{ type: "spring", stiffness: 340, damping: 24 }}
                          className={cn(
                            "rounded-md border bg-background px-2.5 py-1 font-mono text-xs transition-colors",
                            isSelected
                              ? "border-primary/40 text-foreground"
                              : "border-white/10 text-muted-foreground"
                          )}
                        >
                          {item}
                        </motion.span>
                      ))}
                    </div>
                  </button>
                </ScrollReveal>
              );
            })}
          </div>

          {/* interactive 3D model — desktop only, chunk never fetched on mobile */}
          <div className="hidden h-[360px] lg:block">
            {isLg && !reduceMotion ? (
              <TechStack3D progress={progress} activeLayer={active} />
            ) : (
              isLg && (
                <div className="flex h-full flex-col items-center justify-center gap-3">
                  {layers.map((l) => (
                    <div
                      key={l.label}
                      className="w-full max-w-[260px] rounded-lg border border-primary/30 bg-primary/5 px-4 py-2 text-center font-mono text-xs font-medium uppercase tracking-[0.15em] text-primary"
                    >
                      {l.label}
                    </div>
                  ))}
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
