"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, Pause, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "@/components/shared/ScrollReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { certificates } from "@/lib/data";

export function CertificateSection() {
  const allCertificates = [...certificates, ...certificates];
  const reduceMotion = useReducedMotion();
  const carouselRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  // auto-scroll yields to pointer hover, mouse drag, and keyboard focus
  const isPaused = useRef(false);
  // explicit user control (WCAG 2.2.2): ref read by the rAF loop, state drives the button label
  const [playing, setPlaying] = useState(true);
  const playingRef = useRef(true);
  const startX = useRef(0);
  const scrollLeftStart = useRef(0);
  const animationFrameId = useRef<number | null>(null);

  const togglePlaying = () => {
    playingRef.current = !playingRef.current;
    setPlaying(playingRef.current);
  };

  const autoScroll = useCallback(() => {
    if (carouselRef.current && !isDragging.current && !isPaused.current && playingRef.current) {
      const { scrollLeft, scrollWidth } = carouselRef.current;
      carouselRef.current.scrollLeft =
        scrollLeft >= scrollWidth / 2 ? 0 : scrollLeft + 0.7;
    }
    animationFrameId.current = requestAnimationFrame(autoScroll);
  }, []);

  useEffect(() => {
    if (reduceMotion) return; // reduced motion: static scroller, drag/wheel/keys only
    animationFrameId.current = requestAnimationFrame(autoScroll);
    return () => {
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
    };
  }, [autoScroll, reduceMotion]);

  return (
    <section id="certificates" className="py-24 sm:py-32">
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-end justify-between gap-x-6 gap-y-2 px-6 lg:px-16">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Certificates"
            title="Courses & achievements."
          />
        </ScrollReveal>
        <div className="ml-auto flex items-center gap-4">
          <Link
            href="/certificate"
            className="group inline-flex min-h-11 items-center gap-2 font-mono text-sm text-primary hover:underline"
          >
            All certificates
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
          </Link>
          {!reduceMotion && (
            <button
              type="button"
              onClick={togglePlaying}
              aria-label={playing ? "Pause carousel" : "Play carousel"}
              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg border border-border/60 px-4 font-mono text-xs text-muted-foreground transition hover:border-primary/40 hover:text-primary"
            >
              {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {playing ? "Pause" : "Play"}
            </button>
          )}
        </div>
      </div>

      {/* full-width carousel */}
      <div
        ref={carouselRef}
        role="region"
        aria-label="Certificates carousel"
        tabIndex={0}
        className="mt-12 cursor-grab overflow-x-auto active:cursor-grabbing [scrollbar-width:none] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/50"
        onMouseEnter={() => (isPaused.current = true)}
        onFocus={() => (isPaused.current = true)}
        onBlur={() => (isPaused.current = false)}
        onMouseDown={(e) => {
          if (!carouselRef.current) return;
          isDragging.current = true;
          startX.current = e.pageX - carouselRef.current.offsetLeft;
          scrollLeftStart.current = carouselRef.current.scrollLeft;
        }}
        onMouseUp={() => (isDragging.current = false)}
        onMouseLeave={() => {
          isDragging.current = false;
          isPaused.current = false;
        }}
        onMouseMove={(e) => {
          if (!isDragging.current || !carouselRef.current) return;
          e.preventDefault();
          const x = e.pageX - carouselRef.current.offsetLeft;
          carouselRef.current.scrollLeft =
            scrollLeftStart.current - (x - startX.current) * 2;
        }}
      >
        <div className="flex">
          {allCertificates.map((cert, index) => (
            <div
              key={index}
              className="w-[280px] flex-shrink-0 px-3 sm:w-[340px] lg:w-[400px]"
            >
              <div className="glass-card-subtle overflow-hidden rounded-2xl transition-colors duration-300 hover:border-white/20 motion-reduce:transition-none">
                <div className="aspect-video overflow-hidden">
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    width={400}
                    height={225}
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                    draggable={false}
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-display text-sm font-semibold text-foreground line-clamp-1">
                    {cert.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                    {cert.issuer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
