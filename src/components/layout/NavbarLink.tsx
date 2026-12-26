"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { FLUID_EASE, type NavItem } from "./navItems";

export function NavbarLogo({
  isCompactTop,
  onLight,
  onClick,
}: {
  isCompactTop: boolean;
  onLight: boolean;
  onClick: () => void;
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className={cn(
        "flex min-h-[44px] md:min-h-0 items-center gap-1.5 whitespace-nowrap font-display text-lg font-bold tracking-tight transition-[padding,color]",
        FLUID_EASE,
        isCompactTop ? "px-3 md:px-3 lg:px-5" : "px-5 md:px-3 lg:px-5",
        onLight ? "text-panel-foreground" : "text-white hover:text-primary"
      )}
    >
      <svg viewBox="0 0 24 24" aria-hidden className={cn("h-4 w-4", onLight ? "fill-panel-foreground" : "fill-primary")}>
        <path d="M12 0c.95 6.4 4.65 10.5 12 12-7.35 1.5-11.05 5.6-12 12-.95-6.4-4.65-10.5-12-12C7.35 10.5 11.05 6.4 12 0Z" />
      </svg>
      Raga<span className={onLight ? "text-panel-foreground" : "text-primary"}>.</span>
    </Link>
  );
}

export function NavbarLink({
  item,
  activeSection,
  onLight,
  prefersReducedMotion,
  onClick,
  className,
  pillGroup = false,
}: {
  item: NavItem;
  activeSection: string;
  onLight: boolean;
  prefersReducedMotion: boolean;
  onClick?: () => void;
  className?: string;
  pillGroup?: boolean;
}) {
  const id = item.href.replace("/#", "");
  const isActive = activeSection === id;

  return (
    <Link
      href={item.href}
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "relative z-0 whitespace-nowrap rounded-full px-2.5 py-2 font-mono text-xs font-medium tracking-wide transition-colors duration-300 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 lg:px-4 lg:text-sm",
        onLight ? "focus-visible:ring-panel-foreground" : "focus-visible:ring-primary",
        isActive
          ? onLight
            ? pillGroup ? "text-panel-foreground" : "bg-black/10 text-panel-foreground"
            : pillGroup ? "text-primary" : "bg-white/10 text-primary"
          : onLight
            ? "text-panel-foreground/80 hover:bg-black/5 hover:text-panel-foreground"
            : "text-white/60 hover:bg-white/10 hover:text-white",
        className
      )}
    >
      {pillGroup && isActive && (
        <motion.span
          layoutId="nav-active-pill"
          transition={prefersReducedMotion ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
          className={cn("absolute inset-0 -z-10 rounded-full", onLight ? "bg-black/10" : "bg-white/10")}
        />
      )}
      {item.name}
    </Link>
  );
}
