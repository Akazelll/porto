"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowDown } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1], delay },
});

export function HeroSection({ repoCount }: { repoCount: number }) {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-24 sm:px-10 sm:pt-28 lg:px-16"
    >
      {/* gradient mesh — soft blue blobs + one neutral, CSS only, slow drift */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(60%_45%_at_75%_12%,rgba(0,113,227,0.05),transparent_70%)]" />
        <div className="absolute -right-[8%] top-[6%] h-[420px] w-[420px] rounded-full bg-[#0071e3]/15 blur-[110px] motion-safe:animate-[float_16s_ease-in-out_infinite] motion-reduce:animate-none" />
        <div className="absolute right-[16%] top-[40%] h-[320px] w-[320px] rounded-full bg-[#0a84ff]/10 blur-[90px] motion-safe:animate-[float_21s_ease-in-out_infinite_reverse] motion-reduce:animate-none" />
        <div className="absolute -bottom-[8%] right-[2%] h-[340px] w-[340px] rounded-full bg-[#6e6e73]/12 blur-[110px] motion-safe:animate-[float_26s_ease-in-out_infinite] motion-reduce:animate-none" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
        <div className="max-w-full md:max-w-xl lg:max-w-none">

          {/* badge */}
          <motion.div {...fadeUp(0)}>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/8 px-4 py-1.5 font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
              Full Stack Developer
            </span>
          </motion.div>

          {/* name */}
          <motion.h1
            {...fadeUp(0.1)}
            className="mt-7 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-7xl"
          >
            Adam Raga
            <span className="block text-primary">Raga.</span>
          </motion.h1>

          {/* tagline */}
          <motion.p
            {...fadeUp(0.2)}
            className="mt-5 font-display text-xl font-medium text-muted-foreground sm:text-2xl"
          >
            Building web that feels as good as it works.
          </motion.p>

          {/* description */}
          <motion.p
            {...fadeUp(0.3)}
            className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground/80 sm:text-lg"
          >
            I craft responsive, performant, and elegant digital products — from architecture to pixel — with strong attention to UI, UX, and maintainable code.
          </motion.p>

          {/* CTA */}
          <motion.div
            {...fadeUp(0.4)}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a href="#projects">
              <Button
                size="lg"
                className="rounded-xl bg-primary px-7 text-primary-foreground hover:bg-primary/90"
              >
                View Projects
              </Button>
            </a>
            <a href="#contact">
              <Button
                variant="outline"
                size="lg"
                className="rounded-xl border-primary/30 px-7 text-foreground hover:border-primary hover:bg-primary/5"
              >
                Let&apos;s Collaborate
              </Button>
            </a>
          </motion.div>

          {/* socials */}
          <motion.div {...fadeUp(0.5)} className="mt-8 flex items-center gap-1">
            <Link href="https://github.com/Akazelll" target="_blank" rel="noopener noreferrer">
              <Button
                variant="ghost"
                size="icon"
                className="rounded-xl text-muted-foreground hover:bg-primary/8 hover:text-primary"
              >
                <Github className="h-[18px] w-[18px]" />
              </Button>
            </Link>
            <Link href="https://www.linkedin.com/in/adamxraga" target="_blank" rel="noopener noreferrer">
              <Button
                variant="ghost"
                size="icon"
                className="rounded-xl text-muted-foreground hover:bg-primary/8 hover:text-primary"
              >
                <Linkedin className="h-[18px] w-[18px]" />
              </Button>
            </Link>
            <Link href="mailto:adamxraga@gmail.com">
              <Button
                variant="ghost"
                size="icon"
                className="rounded-xl text-muted-foreground hover:bg-primary/8 hover:text-primary"
              >
                <Mail className="h-[18px] w-[18px]" />
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* glass stat card — same copy column order on mobile, floating right on lg */}
        <motion.div {...fadeUp(0.6)} className="w-full max-w-sm justify-self-start lg:justify-self-end lg:max-w-none">
          <div className="glass rounded-2xl p-6 motion-safe:animate-[float_12s_ease-in-out_infinite] motion-reduce:animate-none">
            <div className="space-y-5">
              <div>
                <p className="font-display text-3xl font-semibold tracking-tight text-foreground">3+</p>
                <p className="mt-0.5 text-sm font-medium text-foreground">Years Coding</p>
                <p className="font-mono text-xs text-muted-foreground">since 2023</p>
              </div>
              <div className="border-t border-border/60 pt-5">
                <p className="font-display text-3xl font-semibold tracking-tight text-foreground">{repoCount}+</p>
                <p className="mt-0.5 text-sm font-medium text-foreground">Projects</p>
                <p className="font-mono text-xs text-muted-foreground">public repos on GitHub</p>
              </div>
              <div className="border-t border-border/60 pt-5">
                <p className="font-display text-xl font-semibold tracking-tight text-foreground">Full-Stack Developer</p>
                <p className="mt-0.5 font-mono text-xs text-primary">role focus</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* scroll indicator */}
      {!reduceMotion && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="flex flex-col items-center gap-1.5 text-muted-foreground/35"
          >
            <span className="font-mono text-[10px] uppercase tracking-widest">scroll</span>
            <ArrowDown className="h-3 w-3" />
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
