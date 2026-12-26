"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import { Award, Briefcase, FolderKanban, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { HomeBladeIcon } from "@/components/shared/BrandLogo";
import { LiquidGlass } from "@/components/ui/apple-tahoe-liquid-glass-button";
import { startSmoothScrollToTop } from "@/lib/smoothScroll";
import { cn } from "@/lib/utils";

const FLUID_EASE = "duration-[420ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

interface MobileBottomDockProps {
  pathname: string;
  activeSection: string;
  isCompactDock: boolean;
  onLightBottom: boolean;
  prefersReducedMotion: boolean;
  onNavigate: () => void;
}

function DockIsland({
  onLightBottom,
  isCompactDock,
  children,
}: {
  onLightBottom: boolean;
  isCompactDock: boolean;
  children: ReactNode;
}) {
  return (
    <LiquidGlass
      material="regular"
      appearance={onLightBottom ? "light" : "dark"}
      refraction={18}
      blur={1.5}
      mode="auto"
      interactive={false}
      className={cn(
        "pointer-events-auto !rounded-full transition-[padding,color,background-color,border-color,box-shadow]",
        FLUID_EASE,
        isCompactDock ? "p-1" : "p-1.5",
        onLightBottom
          ? "border border-black/10 shadow-[0_8px_30px_rgb(0,0,0,0.08)]"
          : "border border-white/15 shadow-[0_12px_32px_rgb(0,0,0,0.45)]"
      )}
    >
      {children}
    </LiquidGlass>
  );
}

export function MobileBottomDock({
  pathname,
  activeSection,
  isCompactDock,
  onLightBottom,
  prefersReducedMotion,
  onNavigate,
}: MobileBottomDockProps) {
  const stopScrollRef = useRef<(() => void) | null>(null);
  useEffect(() => () => stopScrollRef.current?.(), []);

  const stopAndNavigate = () => {
    stopScrollRef.current?.();
    onNavigate();
  };

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onNavigate();
    if (pathname !== "/") return;
    e.preventDefault();
    if (window.location.hash) window.history.replaceState(null, "", "/");
    if (window.scrollY <= 0) return;
    if (prefersReducedMotion) {
      window.scrollTo(0, 0);
      return;
    }
    stopScrollRef.current?.();
    stopScrollRef.current = startSmoothScrollToTop(() => {
      stopScrollRef.current = null;
    });
  };

  const isHomeActive = pathname === "/" && activeSection === "";
  const tabs = [
    {
      label: "Home",
      ariaLabel: "Home",
      href: "/",
      icon: <HomeBladeIcon onLight={onLightBottom} className={cn("h-[18px] w-[18px] shrink-0 transition-opacity", !isHomeActive && "opacity-80")} />,
      active: isHomeActive,
      onClick: handleHomeClick,
    },
    { label: "Exp", ariaLabel: "Experience", href: "/#experience", icon: <Briefcase className="h-[18px] w-[18px] shrink-0" aria-hidden />, active: pathname === "/" && activeSection === "experience", onClick: stopAndNavigate },
    { label: "Projects", ariaLabel: "Projects", href: "/projects", icon: <FolderKanban className="h-[18px] w-[18px] shrink-0" aria-hidden />, active: pathname.startsWith("/projects") || (pathname === "/" && activeSection === "projects"), onClick: stopAndNavigate },
    { label: "Certs", ariaLabel: "Certificates", href: "/certificate", icon: <Award className="h-[18px] w-[18px] shrink-0" aria-hidden />, active: pathname.startsWith("/certificate") || (pathname === "/" && activeSection === "certificates"), onClick: stopAndNavigate },
  ];

  const focusRing = onLightBottom ? "focus-visible:ring-panel-foreground" : "focus-visible:ring-primary";
  const isContactActive = pathname === "/" && activeSection === "contact";

  return (
    // z-30 stays below the z-40 top-menu backdrop so tapping outside closes the menu
    <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-center gap-2.5 pointer-events-none px-2.5 pb-[calc(1rem+env(safe-area-inset-bottom))] min-[360px]:px-4 md:hidden">
      <DockIsland onLightBottom={onLightBottom} isCompactDock={isCompactDock}>
        <nav
          aria-label="Quick navigation"
          className={cn(
            "grid grid-cols-4 gap-1 transition-[width]",
            FLUID_EASE,
            isCompactDock ? "w-[min(216px,calc(100vw-6.75rem))]" : "w-[min(296px,calc(100vw-7.75rem))]"
          )}
        >
          {tabs.map((tab) => (
            <Link
              key={tab.ariaLabel}
              href={tab.href}
              aria-label={tab.ariaLabel}
              aria-current={tab.active ? "page" : undefined}
              onClick={tab.onClick}
              className={cn(
                "relative z-0 flex flex-col items-center justify-center rounded-full transition-[height,padding,color] focus-visible:outline-none focus-visible:ring-2",
                FLUID_EASE,
                focusRing,
                isCompactDock ? "h-[48px] px-1" : "h-[52px] px-0.5",
                tab.active
                  ? onLightBottom ? "text-panel-foreground" : "text-primary"
                  : onLightBottom
                    ? "text-panel-foreground/80 hover:bg-black/5 hover:text-panel-foreground"
                    : "text-white/80 hover:bg-white/8 hover:text-white"
              )}
            >
              {tab.active && (
                <motion.span
                  layoutId="mobile-dock-active-pill"
                  transition={prefersReducedMotion ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
                  className={cn("absolute inset-0 -z-10 rounded-full", onLightBottom ? "bg-black/10" : "bg-white/12")}
                />
              )}
              <motion.span
                whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
                className="flex flex-col items-center justify-center"
              >
                {tab.icon}
                <span
                  aria-hidden="true"
                  className={cn(
                    "grid overflow-hidden transition-[grid-template-rows,opacity,transform]",
                    FLUID_EASE,
                    isCompactDock ? "grid-rows-[0fr] translate-y-1 opacity-0" : "grid-rows-[1fr] translate-y-0 opacity-100"
                  )}
                >
                  <span className="min-h-0 overflow-hidden">
                    <span className="block pt-0.5 font-mono text-[9.5px] min-[360px]:text-[10.5px] font-medium leading-none tracking-normal">
                      {tab.label}
                    </span>
                  </span>
                </span>
              </motion.span>
            </Link>
          ))}
        </nav>
      </DockIsland>

      <DockIsland onLightBottom={onLightBottom} isCompactDock={isCompactDock}>
        <Link
          href="/#contact"
          aria-label="Let's Collaborate"
          aria-current={isContactActive ? "page" : undefined}
          onClick={stopAndNavigate}
          className={cn(
            "flex items-center justify-center rounded-full transition-[width,height,color,background-color] focus-visible:outline-none focus-visible:ring-2",
            FLUID_EASE,
            focusRing,
            isCompactDock ? "h-[48px] w-[48px]" : "h-[52px] w-[52px]",
            isContactActive
              ? onLightBottom ? "bg-black/10 text-panel-foreground" : "bg-white/12 text-primary"
              : onLightBottom
                ? "text-panel-foreground/85 hover:bg-black/5 hover:text-panel-foreground"
                : "text-white/85 hover:bg-white/8 hover:text-white"
          )}
        >
          <Mail className="h-[19px] w-[19px] shrink-0" aria-hidden />
        </Link>
      </DockIsland>
    </div>
  );
}
