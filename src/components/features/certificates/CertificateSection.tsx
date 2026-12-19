"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, Pause, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "@/components/shared/ScrollReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { certificates, type Certificate } from "@/lib/data";
import { cn } from "@/lib/utils";

function CertificateItem({ cert }: { cert: Certificate }) {
  return (
    <div className="glass-card-subtle overflow-hidden rounded-2xl transition-colors duration-300 hover:border-white/20 motion-reduce:transition-none">
      <div className="aspect-video overflow-hidden">
        <Image
          src={cert.image}
          alt={cert.title}
          width={400}
          height={225}
          className="h-full w-full object-cover transition duration-500 hover:scale-105 motion-reduce:transition-none motion-reduce:hover:scale-100"
          draggable={false}
        />
      </div>
      <div className="p-4">
        <h3 className="line-clamp-1 font-display text-sm font-semibold text-foreground">
          {cert.title}
        </h3>
        <p className="mt-0.5 font-mono text-xs text-muted-foreground">
          {cert.issuer}
        </p>
      </div>
    </div>
  );
}

export function CertificateSection() {
  const allCertificates = [...certificates, ...certificates];
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const [playing, setPlaying] = useState(true);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Pause desktop marquee off-screen so GPU stays idle during page scroll
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "120px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const marqueeRunning = !reduceMotion && playing && inView;

  return (
    <section id="certificates" ref={sectionRef} className="py-24 sm:py-32">
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-end justify-between gap-x-6 gap-y-2 px-6 lg:px-16">
        <ScrollReveal variant="left">
          <SectionHeading
            eyebrow="Certificates"
            title="Courses & achievements."
          />
        </ScrollReveal>
        <ScrollReveal variant="right" delay={0.08} className="ml-auto flex items-center gap-4">
          <Link
            href="/certificate"
            className="group inline-flex min-h-11 items-center gap-2 font-mono text-sm text-primary hover:underline"
          >
            All certificates
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
          </Link>
          {mounted && !reduceMotion && (
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause carousel" : "Play carousel"}
              className="hidden min-h-11 shrink-0 items-center gap-2 rounded-lg border border-border/60 px-4 font-mono text-xs text-muted-foreground transition hover:border-primary/40 hover:text-primary md:inline-flex"
            >
              {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {playing ? "Pause" : "Play"}
            </button>
          )}
        </ScrollReveal>
      </div>

      {/* Mobile: pure native horizontal swipe (zero JS rAF loop competing with iOS scroll) */}
      <div
        role="region"
        aria-label="Certificates carousel"
        tabIndex={0}
        className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 [scrollbar-width:none] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/50 md:hidden"
      >
        {certificates.map((cert) => (
          <div key={cert.id} className="w-[280px] shrink-0 snap-start sm:w-[320px]">
            <CertificateItem cert={cert} />
          </div>
        ))}
      </div>

      {/* Desktop: GPU-composited CSS marquee paused off-screen and on hover/focus */}
      <div
        role="region"
        aria-label="Certificates marquee"
        tabIndex={0}
        className="group mt-12 hidden overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/50 md:block"
      >
        <div
          className={cn(
            "flex w-max will-change-transform group-hover:[animation-play-state:paused] group-focus-visible:[animation-play-state:paused]",
            !reduceMotion && "animate-[marquee_42s_linear_infinite]"
          )}
          style={{ animationPlayState: marqueeRunning ? "running" : "paused" }}
        >
          {allCertificates.map((cert, index) => (
            <div
              key={`${cert.id}-${index}`}
              aria-hidden={index >= certificates.length || undefined}
              className="w-[340px] shrink-0 px-3 lg:w-[400px]"
            >
              <CertificateItem cert={cert} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
