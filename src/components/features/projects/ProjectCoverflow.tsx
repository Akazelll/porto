"use client";

import { useCallback, useRef, useState } from "react";
import { motion, useReducedMotion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Project } from "@/lib/data";
import { cn } from "@/lib/utils";
import { CoverflowSlide } from "./CoverflowSlide";

export function ProjectCoverflow({ projects }: { projects: Project[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const panBlockClickRef = useRef(false);
  const reduceMotion = useReducedMotion() ?? false;
  const total = projects.length;

  const step = useCallback(
    (delta: number) => {
      if (total <= 1) return;
      setActiveIndex((prev) => (prev + delta + total) % total);
    },
    [total],
  );

  const handlePanEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 42 || Math.abs(info.velocity.x) > 320) {
      panBlockClickRef.current = true;
      step(info.offset.x < 0 ? 1 : -1);
      window.setTimeout(() => {
        panBlockClickRef.current = false;
      }, 100);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    }
  };

  const shouldBlockClick = useCallback(() => panBlockClickRef.current, []);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured projects coverflow"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="mt-10 focus-visible:rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
    >
      <motion.div
        onPanEnd={handlePanEnd}
        style={{ perspective: 1200 }}
        className="relative flex h-[430px] w-full touch-pan-y select-none items-center justify-center overflow-hidden sm:h-[450px] lg:h-[470px]"
      >
        {projects.map((project, index) => (
          <CoverflowSlide
            key={project.id}
            project={project}
            index={index}
            activeIndex={activeIndex}
            total={total}
            reduceMotion={reduceMotion}
            shouldBlockClick={shouldBlockClick}
            onFocusSlide={setActiveIndex}
          />
        ))}
      </motion.div>

      <div className="mt-4 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous project"
          className="glass-card flex min-h-11 min-w-11 items-center justify-center rounded-full text-foreground transition-colors hover:!border-primary/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-1" role="tablist" aria-label="Choose a project">
          {projects.map((project, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Go to ${project.title}`}
                onClick={() => setActiveIndex(index)}
                className="flex min-h-11 min-w-6 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
              >
                <span
                  className={cn(
                    "h-2 rounded-full transition-all duration-300 motion-reduce:transition-none",
                    isActive ? "w-6 bg-primary" : "w-2 bg-white/25 hover:bg-white/50",
                  )}
                />
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next project"
          className="glass-card flex min-h-11 min-w-11 items-center justify-center rounded-full text-foreground transition-colors hover:!border-primary/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
