"use client";

import { Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";

import { LiquidGlassButton } from "@/components/ui/apple-tahoe-liquid-glass-button";
import { PhotoFrame } from "@/components/shared/PhotoFrame";
import { StatBar } from "./StatBar";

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

export function HeroSection({ repoCount }: { repoCount: number | null }) {
  return (
    <section id="home" className="relative isolate">
      {/* full-bleed white card (starts at viewport top so the glass pill never
          sits on the dark bg), rounded only at the bottom */}
      <div data-adaptive-surface className="relative w-full overflow-hidden rounded-b-[2.5rem] bg-panel px-6 pb-10 pt-24 text-panel-foreground sm:px-10 lg:px-16">
        <div className="relative mx-auto w-full max-w-7xl">
          <div className="relative mx-auto max-w-3xl text-center">
          <div className="hero-fade flex items-center justify-center" style={{ animationDelay: "0.05s" }}>
            <span className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-panel-muted">
              Adam Raga · Full Stack Developer
            </span>
          </div>

          <h1 className="hero-rise relative mt-4 font-display text-4xl font-bold leading-[1.08] tracking-tight text-panel-foreground sm:text-5xl lg:text-6xl" style={{ animationDelay: "0.1s" }}>
            Building web that feels
            <br />
            as good as it works.
          </h1>
        </div>

        <div className="relative mt-8 grid items-center gap-8 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-10">
          {/* left: context & CTA */}
          <div className="order-2 flex flex-col items-center gap-6 text-center lg:order-1 lg:items-end lg:pr-8 lg:text-right">
            <p className="hero-fade max-w-sm text-base leading-relaxed text-panel-muted sm:text-lg" style={{ animationDelay: "0.25s" }}>
              From architecture to pixel, I craft responsive, performant digital products with strong attention to UI, UX, and maintainable code.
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

          {/* center: photo */}
          <div className="relative order-1 mx-auto lg:order-2">
            <div
              aria-hidden
              className="hero-fade absolute left-1/2 top-1/2 -z-10 h-[112%] w-[130%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/5"
            />
            <SquiggleArrow className="absolute -left-12 top-8 z-10 hidden h-12 w-12 text-panel-muted/70 lg:block" />
            <div className="hero-rise relative" style={{ animationDelay: "0.15s" }}>
              <PhotoFrame
                src="/images/profilepicture.jpg"
                alt="Portrait of Adam Raga"
                sizes="(max-width: 1023px) 66vw, 290px"
                priority
                tone="light"
                className="aspect-[3/4] w-[min(66vw,290px)]"
              />
              <div className="absolute inset-x-0 -bottom-6 z-10 flex flex-col items-center gap-2">
                <LiquidGlassButton
                  asChild
                  interactive
                  tint="#0B6E4F"
                  material="regular"
                  appearance="light"
                  className="px-7 py-3 text-sm font-semibold text-white shadow-[0_8px_32px_rgba(11,110,79,0.35)]"
                >
                  <Link href="/projects">
                    View Projects
                  </Link>
                </LiquidGlassButton>
                <LiquidGlassButton
                  asChild
                  interactive
                  material="clear"
                  appearance="light"
                  className="border border-black/10 px-7 py-3 text-sm font-semibold text-panel-foreground hover:bg-black/5"
                >
                  <Link href="/#contact">
                    Let&apos;s Collaborate
                  </Link>
                </LiquidGlassButton>
              </div>
            </div>
          </div>

          {/* right: real repo count (server-fetched, non-fork); hidden if the fetch failed */}
          {repoCount !== null && (
            <div className="hero-fade order-3 flex flex-col items-center gap-3 lg:items-start lg:pl-8" style={{ animationDelay: "0.35s" }}>
              <p className="font-display text-4xl font-bold tracking-tight text-panel-foreground sm:text-5xl">
                {repoCount}+ Projects
              </p>
              <p className="max-w-[220px] text-sm leading-relaxed text-panel-muted">
                original non-fork repos, counted live from the GitHub API.
              </p>
            </div>
          )}
        </div>

          {/* stat bar sits inside the card bottom */}
        <StatBar repoCount={repoCount} />
        </div>
      </div>
    </section>
  );
}
