"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ReactNode } from "react";
import { useFinePointer } from "./useFinePointer";

interface MagneticItemProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

const SPRING_CFG = { stiffness: 280, damping: 20, mass: 0.5 };

export function MagneticItem({
  children,
  className,
  strength = 0.28,
}: MagneticItemProps) {
  const reduceMotion = useReducedMotion();
  const finePointer = useFinePointer();

  const xRaw = useMotionValue(0);
  const yRaw = useMotionValue(0);
  const x = useSpring(xRaw, SPRING_CFG);
  const y = useSpring(yRaw, SPRING_CFG);

  const active = finePointer && !reduceMotion;

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!active) return;
    const rect = e.currentTarget.getBoundingClientRect();
    xRaw.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    yRaw.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const handleLeave = () => {
    xRaw.set(0);
    yRaw.set(0);
  };

  return (
    <motion.div
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      whileTap={reduceMotion ? undefined : { scale: 0.94 }}
      style={active ? { x, y } : undefined}
      className={className}
    >
      {children}
    </motion.div>
  );
}
