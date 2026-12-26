"use client";

import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { BrandLogo } from "@/components/shared/BrandLogo";
import ScrollReveal from "@/components/shared/ScrollReveal";
import { MagneticItem } from "@/components/shared/motion/MagneticItem";

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-background">
      <ScrollReveal variant="up" className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-4 px-6 pt-8 pb-28 sm:flex-row md:pb-8 lg:px-16">
        <div className="flex items-center gap-2">
          <BrandLogo className="h-4 w-4 shrink-0" />
          <span className="font-display text-sm font-semibold text-foreground">
            Raga<span className="text-primary">.</span>
          </span>
          <span className="text-border/60">·</span>
          <span className="font-mono text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Adam Raga
          </span>
        </div>
        <div className="flex items-center gap-3">
          <MagneticItem>
            <Link
              href="https://github.com/Akazelll"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex rounded-lg border border-border/60 p-2 text-muted-foreground transition hover:border-primary/40 hover:bg-primary/8 hover:text-primary"
            >
              <Github className="h-4 w-4" />
            </Link>
          </MagneticItem>
          <MagneticItem>
            <Link
              href="https://www.linkedin.com/in/adamxraga"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex rounded-lg border border-border/60 p-2 text-muted-foreground transition hover:border-primary/40 hover:bg-primary/8 hover:text-primary"
            >
              <Linkedin className="h-4 w-4" />
            </Link>
          </MagneticItem>
          <MagneticItem>
            <Link
              href="mailto:adamxraga@gmail.com"
              aria-label="Email"
              className="flex rounded-lg border border-border/60 p-2 text-muted-foreground transition hover:border-primary/40 hover:bg-primary/8 hover:text-primary"
            >
              <Mail className="h-4 w-4" />
            </Link>
          </MagneticItem>
        </div>
      </ScrollReveal>
    </footer>
  );
}
