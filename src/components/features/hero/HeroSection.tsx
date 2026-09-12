"use client";

import { Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { PhotoFrame } from "@/components/shared/PhotoFrame";
import { StatBar } from "./StatBar";
import { cn } from "@/lib/utils";

function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn("fill-primary", className)}>
      <path d="M12 0c.95 6.4 4.65 10.5 12 12-7.35 1.5-11.05 5.6-12 12-.95-6.4-4.65-10.5-12-12C7.35 10.5 11.05 6.4 12 0Z" />
    </svg>
  );
}

function SquiggleArrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 60"
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M52 6C32 2 8 14 10 34c1.2 9 9 14 17 12" />
      <path d="M21 40l7 9 11-6" />
    </svg>
  );
}

export function HeroSection({ repoCount }: { repoCount: number }) {
  return (
    <section id="home" className="relative isolate">
      {/* full-bleed white card (starts at viewport top so the glass pill never
          sits on the dark bg), rounded only at the bottom */}
      <div data-adaptive-surface className="relative w-full overflow-hidden rounded-b-[2.5rem] bg-panel px-6 pb-10 pt-24 text-panel-foreground sm:px-10 lg:px-16">
        {/* soft ambient inside panel */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_40%_at_50%_0%,rgba(14,116,144,0.08),transparent_70%)]"
        />

        <div className="relative mx-auto w-full max-w-7xl">
        {/* centered headline with sparkles */}
        <div className="relative mx-auto max-w-3xl text-center">
          <div className="hero-fade flex items-center justify-center gap-2" style={{ animationDelay: "0.05s" }}>
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-panel-accent" />
            <span className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-panel-muted">
              Adam Raga · Full Stack Developer
            </span>
          </div>

          <h1 className="hero-rise relative mt-4 font-display text-4xl font-bold leading-[1.08] tracking-tight text-panel-foreground sm:text-5xl lg:text-6xl" style={{ animationDelay: "0.1s" }}>
            <Sparkle className="absolute -left-2 top-0 h-7 w-7 -rotate-12 sm:-left-10 sm:h-9 sm:w-9" />
            Building web that feels
            <br />
            as good as it works.
            <Sparkle className="absolute -bottom-1 -right-2 h-6 w-6 rotate-12 sm:-right-8 sm:h-8 sm:w-8" />
          </h1>
        </div>

        {/* three columns: context | photo + widget | social proof */}
        <div className="relative mt-8 grid items-center gap-8 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-10">
          {/* left — context & CTA */}
          <div className="order-2 flex flex-col items-center gap-6 text-center lg:order-1 lg:items-end lg:pr-8 lg:text-right">
            <p className="hero-fade max-w-sm text-base leading-relaxed text-panel-muted sm:text-lg" style={{ animationDelay: "0.25s" }}>
              From architecture to pixel — I craft responsive, performant digital products with strong attention to UI, UX, and maintainable code.
            </p>
            <div className="hero-fade flex items-center gap-1" style={{ animationDelay: "0.3s" }}>
              <Link href="https://github.com/Akazelll" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="flex size-10 items-center justify-center rounded-full text-panel-muted transition-colors hover:bg-panel-foreground/8 hover:text-panel-foreground motion-reduce:transition-none">
                <Github className="h-[18px] w-[18px]" />
              </Link>
              <Link href="https://www.linkedin.com/in/adamxraga" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex size-10 items-center justify-center rounded-full text-panel-muted transition-colors hover:bg-panel-foreground/8 hover:text-panel-foreground motion-reduce:transition-none">
                <Linkedin className="h-[18px] w-[18px]" />
              </Link>
              <Link href="mailto:adamxraga@gmail.com" aria-label="Email" className="flex size-10 items-center justify-center rounded-full text-panel-muted transition-colors hover:bg-panel-foreground/8 hover:text-panel-foreground motion-reduce:transition-none">
                <Mail className="h-[18px] w-[18px]" />
              </Link>
            </div>
          </div>

          {/* center — photo on circle + floating action widget */}
          <div className="relative order-1 mx-auto lg:order-2">
            {/* light-gray circle backdrop */}
            <div
              aria-hidden
              className="hero-fade absolute left-1/2 top-1/2 -z-10 h-[112%] w-[130%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/5"
            />
            <SquiggleArrow className="absolute -left-12 top-8 z-10 hidden h-12 w-12 text-panel-muted/70 lg:block" />
            <div className="hero-fade relative" style={{ animationDelay: "0.15s" }}>
              <PhotoFrame
                src="/images/profilepicture.jpg"
                alt="Portrait of Adam Raga"
                sizes="(max-width: 1023px) 66vw, 290px"
                priority
                tone="light"
                className="aspect-[3/4] w-[min(66vw,290px)]"
              />
              {/* floating action widget over image bottom */}
              <div className="absolute inset-x-0 -bottom-6 z-10 flex flex-col items-center gap-2">
                <Link href="/projects">
                  <Button size="lg" className="rounded-full bg-primary px-6 font-semibold text-primary-foreground shadow-[0_8px_32px_rgba(14,116,144,0.45)] hover:bg-primary/90">
                    View Projects
                  </Button>
                </Link>
                <Link href="/#contact">
                  <Button
                    size="lg"
                    className="rounded-full border border-black/10 bg-panel/80 px-6 font-semibold text-panel-foreground backdrop-blur hover:bg-panel"
                  >
                    Let&apos;s Collaborate
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* right — social proof */}
          <div className="hero-fade order-3 flex flex-col items-center gap-3 lg:items-start lg:pl-8" style={{ animationDelay: "0.35s" }}>
            <div role="img" aria-label="Rated 5 stars" className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} viewBox="0 0 24 24" aria-hidden className="h-5 w-5 fill-primary stroke-panel-accent/40" strokeWidth="1">
                  <path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1L12 2z" />
                </svg>
              ))}
            </div>
            <p className="font-display text-4xl font-bold tracking-tight text-panel-foreground sm:text-5xl">
              {repoCount}+ Projects
            </p>
            <p className="max-w-[220px] text-sm leading-relaxed text-panel-muted">
              original repos on GitHub — and counting, still shipping every week.
            </p>
          </div>
        </div>

        {/* stat bar — inside the bottom of the card, like the reference */}
        <StatBar repoCount={repoCount} />
        </div>
      </div>
    </section>
  );
}
