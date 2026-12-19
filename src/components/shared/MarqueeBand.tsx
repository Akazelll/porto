"use client";

import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const PHRASE = "BUILD · SHIP · ITERATE";

export function MarqueeBand() {
  const ref = useRef<HTMLElement>(null);
  const [mounted, setMounted] = useState(false);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const rotate = useTransform(scrollYProgress, [0, 0.5, 1], [-2.2, -0.6, 1.4]);
  const scrubX = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  useEffect(() => {
    setMounted(true);
  }, []);

  const staticMode = mounted && Boolean(reduceMotion);

  return (
    <section ref={ref} className="relative overflow-hidden py-24 sm:py-32">
      <motion.div
        style={staticMode ? undefined : { rotate }}
        className="will-change-transform"
      >
        <Link
          href="#contact"
          data-adaptive-surface
          className="group block border-y border-primary/30 bg-primary py-5 transition-transform duration-300 hover:scale-[1.01] motion-reduce:transition-none"
        >
          {staticMode ? (
            <p className="text-center font-display text-2xl font-bold tracking-tight text-primary-foreground sm:text-3xl">
              {PHRASE} <span className="font-mono text-sm font-medium">- Contact Me</span>
            </p>
          ) : (
            <motion.div style={{ x: scrubX }}>
              <div className="flex w-max motion-safe:animate-[marquee_28s_linear_infinite] motion-reduce:animate-none group-hover:[animation-play-state:paused] group-focus-visible:[animation-play-state:paused]">
                <span className="sr-only">Contact me</span>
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
            </motion.div>
          )}
        </Link>
      </motion.div>
    </section>
  );
}
