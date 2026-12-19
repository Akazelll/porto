"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ReactNode, useState } from "react";
import { cn } from "@/lib/utils";
import { useFinePointer } from "./useFinePointer";

interface InteractiveCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  spotlight?: boolean;
}

const SPRING_CFG = { stiffness: 260, damping: 24, mass: 0.6 };

export function InteractiveCard({
  children,
  className,
  maxTilt = 4.5,
  spotlight = true,
}: InteractiveCardProps) {
  const reduceMotion = useReducedMotion();
  const finePointer = useFinePointer();
  const [hovered, setHovered] = useState(false);

  const rxRaw = useMotionValue(0);
  const ryRaw = useMotionValue(0);
  const spotX = useMotionValue(0);
  const spotY = useMotionValue(0);

  const rotateX = useSpring(rxRaw, SPRING_CFG);
  const rotateY = useSpring(ryRaw, SPRING_CFG);
  const glare = useMotionTemplate`radial-gradient(240px circle at ${spotX}px ${spotY}px, rgba(0, 229, 255, 0.14), transparent 72%)`;

  const interactiveDesktop = finePointer && !reduceMotion;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactiveDesktop) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / rect.width - 0.5;
    const py = y / rect.height - 0.5;
    rxRaw.set(-py * maxTilt * 2);
    ryRaw.set(px * maxTilt * 2);
    spotX.set(x);
    spotY.set(y);
  };

  const resetPointer = () => {
    setHovered(false);
    rxRaw.set(0);
    ryRaw.set(0);
  };

  return (
    <motion.div
      onPointerEnter={() => interactiveDesktop && setHovered(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      whileHover={interactiveDesktop ? { y: -3 } : undefined}
      whileTap={reduceMotion ? undefined : { scale: 0.985 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      style={
        interactiveDesktop
          ? { rotateX, rotateY, transformPerspective: 900 }
          : undefined
      }
      className={cn("relative will-change-transform", className)}
    >
      {children}
      {interactiveDesktop && spotlight && (
        <motion.span
          aria-hidden
          initial={false}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.2 }}
          style={{ background: glare }}
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit]"
        />
      )}
    </motion.div>
  );
}
