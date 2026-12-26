"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/shared/BrandLogo";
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
      aria-label="Adam Raga - Home"
      onClick={onClick}
      className={cn(
        "flex min-h-[44px] min-w-[44px] md:min-h-[36px] md:min-w-[36px] items-center justify-center rounded-full transition-[padding,transform] focus-visible:outline-none focus-visible:ring-2",
        FLUID_EASE,
        onLight ? "focus-visible:ring-panel-foreground" : "focus-visible:ring-primary",
        isCompactTop ? "px-2.5 md:px-3 lg:px-4" : "px-3 md:px-3 lg:px-5"
      )}
    >
      <BrandLogo onLight={onLight} className="h-7 w-7 transition-transform duration-200 hover:scale-105 motion-reduce:transition-none motion-reduce:hover:scale-100" />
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
