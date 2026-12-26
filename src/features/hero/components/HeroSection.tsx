"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { useIntroReady } from "@/features/intro";
import { LiquidGlassButton } from "@/components/ui/apple-tahoe-liquid-glass-button";
import { MagneticItem } from "@/components/shared/motion/MagneticItem";
import { PhotoFrame } from "@/components/shared/PhotoFrame";
import { SquiggleArrow } from "./SquiggleArrow";
import { StatBar } from "./StatBar";

const APPLE_EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSection({ repoCount }: { repoCount: number | null }) {
  const sectionRef = useRef<HTMLElement>(null);
  const ready = useIntroReady();
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const photoScrollY = useTransform(scrollYProgress, [0, 1], [0, -56]);
  const photoScrollScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const headingScrollY = useTransform(scrollYProgress, [0, 1], [0, -32]);

  const fadeUp = (delay: number, y = 22) => ({
    initial: false as const,
    animate: reduceMotion || ready ? { opacity: 1, y: 0 } : { opacity: 0, y },
    transition: reduceMotion
      ? { duration: 0 }
      : { duration: 0.62, delay: ready ? delay : 0, ease: APPLE_EASE },
  });

  return (
    <section id="home" ref={sectionRef} className="relative isolate">
      {/* full-bleed white card (starts at viewport top so the glass pill never
          sits on the dark bg), rounded only at the bottom */}
      <div data-adaptive-surface className="relative w-full overflow-hidden rounded-b-[2.5rem] bg-panel px-6 pb-10 pt-24 text-panel-foreground sm:px-10 lg:px-16">
        <div className="relative mx-auto w-full max-w-7xl">
          <motion.div
            style={reduceMotion ? undefined : { y: headingScrollY }}
            className="relative mx-auto max-w-3xl text-center"
          >
            <h1 className="relative">
              <motion.span {...fadeUp(0.04, -12)} className="flex items-center justify-center">
                <span className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-panel-muted">
                  Adam Raga · Full Stack Developer
                </span>
              </motion.span>

              <span className="mt-4 block font-display text-4xl font-bold leading-[1.08] tracking-tight text-panel-foreground sm:text-5xl lg:text-6xl">
                <span className="block overflow-hidden">
                  <motion.span
                    initial={false}
                    animate={reduceMotion || ready ? { y: "0%", opacity: 1 } : { y: "105%", opacity: 0 }}
                    transition={{ duration: 0.68, delay: ready ? 0.1 : 0, ease: APPLE_EASE }}
                    className="block"
                  >
                    Building web that feels
                  </motion.span>
                </span>
                <span className="block overflow-hidden">
                  <motion.span
                    initial={false}
                    animate={reduceMotion || ready ? { y: "0%", opacity: 1 } : { y: "105%", opacity: 0 }}
                    transition={{ duration: 0.68, delay: ready ? 0.18 : 0, ease: APPLE_EASE }}
                    className="block"
                  >
                    as good as it works.
                  </motion.span>
                </span>
              </span>
            </h1>
          </motion.div>

          <div className="relative mt-8 grid items-center gap-8 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-10">
            <div className="order-2 flex flex-col items-center gap-6 text-center lg:order-1 lg:items-end lg:pr-8 lg:text-right">
              <motion.p
                {...fadeUp(0.28)}
                className="max-w-sm text-base leading-relaxed text-panel-muted sm:text-lg"
              >
                From architecture to pixel, I craft responsive, performant digital products with strong attention to UI, UX, and maintainable code.
              </motion.p>
              <motion.div {...fadeUp(0.34, 16)} className="flex items-center gap-1">
                <MagneticItem>
                  <Link href="https://github.com/Akazelll" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="flex size-10 items-center justify-center rounded-full text-panel-muted transition-colors hover:bg-panel-foreground/8 hover:text-panel-foreground motion-reduce:transition-none">
                    <Github className="h-[18px] w-[18px]" />
                  </Link>
                </MagneticItem>
                <MagneticItem>
                  <Link href="https://www.linkedin.com/in/adamxraga" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex size-10 items-center justify-center rounded-full text-panel-muted transition-colors hover:bg-panel-foreground/8 hover:text-panel-foreground motion-reduce:transition-none">
                    <Linkedin className="h-[18px] w-[18px]" />
                  </Link>
                </MagneticItem>
                <MagneticItem>
                  <Link href="mailto:adamxraga@gmail.com" aria-label="Email" className="flex size-10 items-center justify-center rounded-full text-panel-muted transition-colors hover:bg-panel-foreground/8 hover:text-panel-foreground motion-reduce:transition-none">
                    <Mail className="h-[18px] w-[18px]" />
                  </Link>
                </MagneticItem>
              </motion.div>
            </div>

            <div className="relative order-1 mx-auto lg:order-2">
              <div
                aria-hidden
                className="absolute left-1/2 top-1/2 -z-10 h-[112%] w-[130%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/5"
              />
              <SquiggleArrow ready={ready} className="absolute -left-12 top-8 z-10 hidden h-12 w-12 text-panel-muted/70 lg:block" />
              <motion.div
                style={reduceMotion ? undefined : { y: photoScrollY, scale: photoScrollScale }}
                className="will-change-transform"
              >
                <motion.div
                  initial={false}
                  animate={
                    reduceMotion || ready
                      ? { opacity: 1, scale: 1, y: 0 }
                      : { opacity: 1, scale: 0.95, y: 0 }
                  }
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { duration: 0.72, delay: ready ? 0.08 : 0, ease: APPLE_EASE }
                  }
                  className="relative"
                >
                  <PhotoFrame
                    src="/images/profilepicture.jpg"
                    alt="Portrait of Adam Raga"
                    sizes="(max-width: 1023px) 66vw, 290px"
                    priority
                    tone="light"
                    className="aspect-[3/4] w-[min(66vw,290px)]"
                  />
                  <motion.div
                    initial={false}
                    animate={reduceMotion || ready ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 16, scale: 0.95 }}
                    transition={{ duration: 0.56, delay: ready ? 0.38 : 0, ease: APPLE_EASE }}
                    className="absolute inset-x-0 -bottom-6 z-10 hidden flex-col items-center gap-2 md:flex"
                  >
                    <LiquidGlassButton
                      asChild
                      interactive
                      material="regular"
                      appearance="dark"
                      refraction={22}
                      blur={0.6}
                      dispersion={0.18}
                      className="px-7 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(0,0,0,0.4)] focus-visible:ring-primary/70"
                    >
                      <Link href="/projects">View Projects</Link>
                    </LiquidGlassButton>
                    <LiquidGlassButton
                      asChild
                      interactive
                      material="clear"
                      appearance="light"
                      refraction={22}
                      blur={0.6}
                      dispersion={0.18}
                      className="px-7 py-3 text-sm font-semibold text-panel-foreground shadow-[0_8px_24px_rgba(16,20,24,0.12)] focus-visible:ring-panel-foreground"
                    >
                      <Link href="/#contact">Let&apos;s Collaborate</Link>
                    </LiquidGlassButton>
                  </motion.div>
                </motion.div>
              </motion.div>
            </div>

            {/* right: real repo count (server-fetched, non-fork); hidden if the fetch failed */}
            {repoCount !== null && (
              <motion.div {...fadeUp(0.36)} className="order-3 flex flex-col items-center gap-3 lg:items-start lg:pl-8">
                <p className="font-display text-4xl font-bold tracking-tight text-panel-foreground sm:text-5xl">
                  {repoCount}+ Projects
                </p>
                <p className="max-w-[220px] text-sm leading-relaxed text-panel-muted">
                  original non-fork repos, counted live from the GitHub API.
                </p>
              </motion.div>
            )}
          </div>

          <motion.div {...fadeUp(0.44, 18)}>
            <StatBar repoCount={repoCount} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
