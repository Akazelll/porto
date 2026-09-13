"use client";

import Link from "next/link";
import { useReducedMotion } from "framer-motion";

const PHRASE = "BUILD · SHIP · ITERATE";

export function MarqueeBand() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <Link
        href="#contact"
        data-adaptive-surface
        className="group block -rotate-1 border-y border-primary/30 bg-primary py-5 transition-transform duration-300 hover:rotate-0 motion-reduce:transition-none"
      >
        {reduceMotion ? (
          <p className="text-center font-display text-2xl font-bold tracking-tight text-primary-foreground sm:text-3xl">
            {PHRASE} <span className="font-mono text-sm font-medium">→ Hubungi Saya</span>
          </p>
        ) : (
          <div className="flex w-max motion-safe:animate-[marquee_28s_linear_infinite] motion-reduce:animate-none group-hover:[animation-play-state:paused] group-focus-visible:[animation-play-state:paused]">
            <span className="sr-only">Hubungi saya</span>
            {Array.from({ length: 8 }).map((_, i) => (
              <span
                key={i}
                aria-hidden
                className="whitespace-nowrap px-8 font-display text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl"
              >
                {PHRASE} ·
              </span>
            ))}
          </div>
        )}
      </Link>
    </section>
  );
}
