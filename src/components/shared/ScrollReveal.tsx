"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { ReactNode, useRef } from "react";

export type RevealVariant = "up" | "down" | "left" | "right" | "scale";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: RevealVariant;
}

const HIDDEN_STATES: Record<RevealVariant, { opacity: number; x?: number; y?: number; scale?: number }> = {
  up: { opacity: 0, y: 26, scale: 0.985 },
  down: { opacity: 0, y: -22 },
  left: { opacity: 0, x: -28 },
  right: { opacity: 0, x: 28 },
  scale: { opacity: 0, scale: 0.93, y: 14 },
};

const VISIBLE_STATE = { opacity: 1, x: 0, y: 0, scale: 1 };

export default function ScrollReveal({
  children,
  className,
  delay = 0,
  variant = "up",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false, amount: "some", margin: "0px 0px -32px 0px" });
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={false}
      animate={reduceMotion || inView ? VISIBLE_STATE : HIDDEN_STATES[variant]}
      transition={
        reduceMotion
          ? { duration: 0 }
          : {
              duration: inView ? 0.54 : 0.32,
              ease: [0.22, 1, 0.36, 1],
              delay: inView ? delay : 0,
            }
      }
    >
      {children}
    </motion.div>
  );
}
