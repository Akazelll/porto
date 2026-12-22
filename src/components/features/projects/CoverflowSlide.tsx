"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data";
import { cn } from "@/lib/utils";

function getCircularOffset(index: number, activeIndex: number, total: number) {
  let diff = (index - activeIndex) % total;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

function getPose(offset: number, reducedMotion: boolean) {
  const abs = Math.abs(offset);
  const sign = offset > 0 ? 1 : -1;

  if (abs === 0) return { x: "0%", scale: 1, rotateY: 0, opacity: 1, zIndex: 30 };
  if (abs === 1) {
    return {
      x: `${sign * 68}%`,
      scale: 0.85,
      rotateY: reducedMotion ? 0 : sign * -28,
      opacity: 0.72,
      zIndex: 20,
    };
  }
  if (abs === 2) {
    return {
      x: `${sign * 124}%`,
      scale: 0.72,
      rotateY: reducedMotion ? 0 : sign * -40,
      opacity: 0.35,
      zIndex: 10,
    };
  }
  return {
    x: `${sign * 140}%`,
    scale: 0.62,
    rotateY: reducedMotion ? 0 : sign * -48,
    opacity: 0,
    zIndex: 0,
  };
}

interface CoverflowSlideProps {
  project: Project;
  index: number;
  activeIndex: number;
  total: number;
  reduceMotion: boolean;
  shouldBlockClick: () => boolean;
  onFocusSlide: (index: number) => void;
}

export function CoverflowSlide({
  project,
  index,
  activeIndex,
  total,
  reduceMotion,
  shouldBlockClick,
  onFocusSlide,
}: CoverflowSlideProps) {
  const offset = getCircularOffset(index, activeIndex, total);
  const isCenter = offset === 0;
  const isHidden = Math.abs(offset) >= 3;
  const pose = getPose(offset, reduceMotion);

  const body = (
    <>
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          fill
          priority={index < 3}
          sizes="(max-width: 640px) 78vw, 416px"
          className={cn(
            "object-cover transition duration-500 motion-reduce:transition-none",
            isCenter && "group-hover:scale-105 motion-reduce:group-hover:scale-100",
          )}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
      </div>
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <h3
            className={cn(
              "font-display text-lg font-bold tracking-tight transition-colors duration-300 motion-reduce:transition-none",
              isCenter ? "text-foreground group-hover:text-primary" : "text-foreground/85",
            )}
          >
            {project.title}
          </h3>
          {isCenter && (
            <ArrowUpRight className="mt-0.5 h-5 w-5 shrink-0 text-primary transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
          )}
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
    </>
  );

  return (
    <motion.div
      initial={false}
      animate={{ x: pose.x, scale: pose.scale, rotateY: pose.rotateY, opacity: pose.opacity }}
      transition={
        reduceMotion
          ? { duration: 0.15 }
          : { type: "spring", stiffness: 260, damping: 28, mass: 0.9 }
      }
      style={{ zIndex: pose.zIndex, transformStyle: "preserve-3d" }}
      aria-hidden={isHidden || undefined}
      className={cn(
        "absolute w-[min(78vw,22.5rem)] sm:w-[24rem] lg:w-[26rem]",
        isHidden && "pointer-events-none",
      )}
    >
      {isCenter ? (
        <Link
          href={`/projects/${project.slug}`}
          data-cursor="VIEW"
          draggable={false}
          onClickCapture={(e) => {
            if (shouldBlockClick()) e.preventDefault();
          }}
          className="glass-card group block overflow-hidden rounded-2xl !border-primary/45 !bg-[#0e131a]/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_18px_40px_-12px_rgba(0,229,255,0.18)] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 motion-reduce:transition-none"
        >
          {body}
        </Link>
      ) : (
        <button
          type="button"
          tabIndex={isHidden ? -1 : 0}
          onClick={() => {
            if (!shouldBlockClick()) onFocusSlide(index);
          }}
          aria-label={`Focus ${project.title}`}
          className="glass-card block w-full cursor-pointer overflow-hidden rounded-2xl !bg-[#0c1117]/95 text-left transition-colors duration-300 hover:!border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 motion-reduce:transition-none"
        >
          {body}
        </button>
      )}
    </motion.div>
  );
}
