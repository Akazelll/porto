"use client";

import { useCallback, useRef, useState } from "react";
import { LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Maximize2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "@/components/shared/ScrollReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { certificates } from "../services/certificateService";
import { cn } from "@/lib/utils";
import { CertificateLightbox } from "./CertificateLightbox";

function getBentoTileClass(index: number) {
  if (index === 0) {
    return "sm:col-span-2 lg:col-span-2 lg:row-span-2 aspect-[16/10] lg:aspect-auto lg:h-full";
  }
  if (index === 5) {
    return "sm:col-span-2 lg:col-span-2 aspect-[16/10] lg:aspect-auto lg:h-full";
  }
  return "aspect-[16/10]";
}

export function CertificateSection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduceMotion = useReducedMotion() ?? false;

  const handleClose = useCallback(() => {
    const idx = selectedIndex;
    setSelectedIndex(null);
    if (idx !== null) {
      requestAnimationFrame(() => triggerRefs.current[idx]?.focus());
    }
  }, [selectedIndex]);

  return (
    <section id="certificates" className="py-24 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-16">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <ScrollReveal variant="left">
            <SectionHeading
              eyebrow="Certificates"
              title="Courses & achievements."
            />
          </ScrollReveal>
          <ScrollReveal variant="right" delay={0.08} className="ml-auto">
            <Link
              href="/certificate"
              className="group inline-flex min-h-11 items-center gap-2 font-mono text-sm text-primary hover:underline focus-visible:rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              All certificates
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
            </Link>
          </ScrollReveal>
        </div>

        <LayoutGroup id="certificates-bento-gallery">
          <div
            onMouseLeave={() => setHoveredId(null)}
            className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5"
          >
            {certificates.map((cert, index) => {
              const isSelected = selectedIndex === index;
              const isDimmed = hoveredId !== null && hoveredId !== cert.id;
              const isFeatured = index === 0 || index === 5;
              const tileClass = getBentoTileClass(index);

              if (isSelected) {
                return (
                  <div
                    key={cert.id}
                    aria-hidden
                    className={cn(tileClass, "invisible rounded-2xl")}
                  />
                );
              }

              return (
                <motion.button
                  key={cert.id}
                  ref={(el) => {
                    triggerRefs.current[index] = el;
                  }}
                  type="button"
                  layoutId={reduceMotion ? undefined : `bento-cert-${cert.id}`}
                  data-cursor="PREVIEW"
                  onClick={() => {
                    setHoveredId(null);
                    setSelectedIndex(index);
                  }}
                  onMouseEnter={() => setHoveredId(cert.id)}
                  animate={{
                    opacity: isDimmed ? 0.48 : 1,
                    scale: reduceMotion ? 1 : isDimmed ? 0.985 : 1,
                  }}
                  transition={
                    reduceMotion
                      ? { duration: 0.15 }
                      : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }
                  }
                  aria-label={`Preview ${cert.title} certificate`}
                  className={cn(
                    tileClass,
                    "glass-card-subtle group relative cursor-pointer overflow-hidden rounded-2xl border border-white/10 text-left transition-colors duration-300 hover:border-primary/50 focus-visible:border-primary/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/80 motion-reduce:transition-none",
                  )}
                >
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    fill
                    priority={index < 2}
                    sizes={
                      isFeatured
                        ? "(max-width: 640px) 92vw, (max-width: 1024px) 92vw, 46vw"
                        : "(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 23vw"
                    }
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    draggable={false}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070a0e]/95 via-[#070a0e]/50 via-45% to-transparent" />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white/85 opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                  <div className={cn("relative z-10 flex h-full flex-col justify-end", index === 0 ? "p-5 sm:p-6" : "p-4")}>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-primary/95">
                      {cert.issuer}
                    </p>
                    <h3
                      className={cn(
                        "mt-1 line-clamp-2 font-display font-semibold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-primary motion-reduce:transition-none",
                        index === 0 ? "text-base sm:text-xl" : "text-sm sm:text-[15px]",
                      )}
                    >
                      {cert.title}
                    </h3>
                  </div>
                </motion.button>
              );
            })}
          </div>

          <CertificateLightbox
            certificates={certificates}
            selectedIndex={selectedIndex}
            reduceMotion={reduceMotion}
            onClose={handleClose}
            onSelectIndex={setSelectedIndex}
          />
        </LayoutGroup>
      </div>
    </section>
  );
}
