"use client";

import { motion, useReducedMotion } from "framer-motion";

const APPLE_EASE = [0.22, 1, 0.36, 1] as const;

export function SquiggleArrow({
  ready,
  className,
}: {
  ready: boolean;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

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
      <motion.path
        d="M52 6C32 2 8 14 10 34c1.2 9 9 14 17 12"
        initial={false}
        animate={
          reduceMotion
            ? { pathLength: 1 }
            : { pathLength: ready ? 1 : 0, opacity: ready ? 1 : 0 }
        }
        transition={{ duration: 0.7, delay: ready ? 0.44 : 0, ease: APPLE_EASE }}
      />
      <motion.path
        d="M21 40l7 9 11-6"
        initial={false}
        animate={
          reduceMotion
            ? { pathLength: 1 }
            : { pathLength: ready ? 1 : 0, opacity: ready ? 1 : 0 }
        }
        transition={{ duration: 0.35, delay: ready ? 0.72 : 0, ease: APPLE_EASE }}
      />
    </svg>
  );
}
