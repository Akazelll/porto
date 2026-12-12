"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Award, FolderKanban, Mail, Menu, X } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { LiquidGlass } from "@/components/ui/apple-tahoe-liquid-glass-button";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navigationItems = [
  { name: "About", href: "/#about" },
  { name: "Skills", href: "/#skills" },
  { name: "Projects", href: "/#projects" },
  { name: "Certificates", href: "/#certificates" },
  { name: "Contact", href: "/#contact" },
];

// vertical span of the floating pill (top-4 + ~60px height) in viewport px
const PILL_TOP = 16;
const PILL_BOTTOM = 76;

export function Navbar() {
  const [activeSection, setActiveSection] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // true = pill floats over a LIGHT surface (hero card / cyan marquee) → dark text
  const [onLight, setOnLight] = useState(false);
  const [onLightBottom, setOnLightBottom] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/") {
      setOnLight(false);
      setOnLightBottom(false);
      return;
    }

    const sections = navigationItems
      .map((item) => {
        const id = item.href.replace("/#", "");
        return { id, el: document.getElementById(id) };
      })
      .filter((s): s is { id: string; el: HTMLElement } => Boolean(s.el));
    const lightSurfaces = Array.from(document.querySelectorAll<HTMLElement>("[data-adaptive-surface]"));

    let rafId = 0;
    let ticking = false;

    const update = () => {
      ticking = false;
      const scrollPosition = window.scrollY + 180;
      let currentSection = "";
      for (const { id, el } of sections) {
        if (scrollPosition >= el.offsetTop && scrollPosition < el.offsetTop + el.clientHeight) {
          currentSection = id;
          break;
        }
      }
      setActiveSection((prev) => (prev === currentSection ? prev : currentSection));

      const dockBottom = window.innerHeight - 16;
      const dockTop = dockBottom - 68;
      let overLight = false;
      let overLightBottom = false;
      for (const el of lightSurfaces) {
        const r = el.getBoundingClientRect();
        if (r.top < PILL_BOTTOM && r.bottom > PILL_TOP) overLight = true;
        if (r.top < dockBottom && r.bottom > dockTop) overLightBottom = true;
      }
      setOnLight((prev) => (prev === overLight ? prev : overLight));
      setOnLightBottom((prev) => (prev === overLightBottom ? prev : overLightBottom));
    };

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      rafId = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const startY = window.scrollY;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onScroll = () => {
      // >8px threshold avoids closing on tiny mobile touch jitter
      if (Math.abs(window.scrollY - startY) > 8) setIsMenuOpen(false);
    };
    const desktopMq = window.matchMedia("(min-width: 768px)");
    const onMediaChange = (e: MediaQueryListEvent) => {
      if (e.matches) setIsMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    desktopMq.addEventListener("change", onMediaChange);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScroll);
      desktopMq.removeEventListener("change", onMediaChange);
    };
  }, [isMenuOpen]);

  const leftLinks = navigationItems.filter((i) => ["About", "Skills"].includes(i.name));
  const rightLinks = navigationItems.filter((i) => ["Projects", "Contact"].includes(i.name));

  const NavLink = ({
    item,
    onClick,
    className,
  }: {
    item: { name: string; href: string };
    onClick?: () => void;
    className?: string;
  }) => {
    const id = item.href.replace("/#", "");
    const isActive = activeSection === id;
    return (
      <Link
        href={item.href}
        onClick={onClick}
        aria-current={isActive ? "page" : undefined}
        className={cn(
          "rounded-full px-5 py-2 font-mono text-sm font-medium tracking-wide transition-colors duration-300 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2",
          onLight ? "focus-visible:ring-panel-foreground" : "focus-visible:ring-primary",
          isActive
            ? onLight
              ? "bg-black/10 text-panel-foreground"
              : "bg-white/10 text-primary"
            : onLight
              ? "text-panel-foreground/80 hover:bg-black/5 hover:text-panel-foreground"
              : "text-white/60 hover:bg-white/10 hover:text-white",
          className
        )}
      >
        {item.name}
      </Link>
    );
  };

  const logo = (
    <Link
      href="/"
      onClick={() => setIsMenuOpen(false)}
      className={cn(
        "flex items-center gap-1.5 px-5 font-display text-lg font-bold tracking-tight transition-colors duration-300 motion-reduce:transition-none",
        onLight ? "text-panel-foreground" : "text-white hover:text-primary"
      )}
    >
      <svg viewBox="0 0 24 24" aria-hidden className={cn("h-4 w-4", onLight ? "fill-panel-foreground" : "fill-primary")}>
        <path d="M12 0c.95 6.4 4.65 10.5 12 12-7.35 1.5-11.05 5.6-12 12-.95-6.4-4.65-10.5-12-12C7.35 10.5 11.05 6.4 12 0Z" />
      </svg>
      Raga<span className={onLight ? "text-panel-foreground" : "text-primary"}>.</span>
    </Link>
  );

  const content = (
    <nav aria-label="Main navigation" className="relative flex w-full flex-col md:flex-row md:items-center md:justify-between">
      {/* desktop: links | logo | links */}
      <div className="hidden flex-1 items-center gap-0.5 py-2.5 pl-2.5 md:flex">
        {leftLinks.map((item) => (
          <NavLink key={item.name} item={item} />
        ))}
      </div>
      <div className="hidden py-2.5 md:flex">{logo}</div>
      <div className="hidden flex-1 items-center justify-end gap-0.5 py-2.5 pr-2.5 md:flex">
        {rightLinks.map((item) => (
          <NavLink key={item.name} item={item} />
        ))}
      </div>

      {/* mobile: logo + toggle + expanding liquid glass drawer */}
      <div className="flex w-full items-center justify-between py-1.5 pl-2.5 pr-3 md:hidden">
        {logo}
        <Button
          ref={toggleRef}
          type="button"
          variant="ghost"
          size="icon"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsMenuOpen((open) => !open)}
          className={cn(
            "size-11 rounded-full focus-visible:ring-2",
            onLight
              ? "text-panel-foreground hover:bg-black/5 hover:text-panel-foreground focus-visible:ring-panel-foreground"
              : "text-white hover:bg-white/10 hover:text-white focus-visible:ring-primary"
          )}
        >
          <span className="relative flex size-6 items-center justify-center">
            <motion.span
              aria-hidden
              initial={false}
              animate={{
                opacity: isMenuOpen ? 0 : 1,
                rotate: isMenuOpen ? 90 : 0,
                scale: isMenuOpen ? 0.6 : 1,
              }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
              }
              className="absolute inset-0 flex items-center justify-center"
            >
              <Menu className="size-6" />
            </motion.span>
            <motion.span
              aria-hidden
              initial={false}
              animate={{
                opacity: isMenuOpen ? 1 : 0,
                rotate: isMenuOpen ? 0 : -90,
                scale: isMenuOpen ? 1 : 0.6,
              }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
              }
              className="absolute inset-0 flex items-center justify-center"
            >
              <X className="size-6" />
            </motion.span>
          </span>
        </Button>
      </div>

      <motion.div
        id="mobile-nav-menu"
        aria-hidden={!isMenuOpen}
        inert={!isMenuOpen}
        initial={false}
        animate={{ height: isMenuOpen ? "auto" : 0 }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : isMenuOpen
              ? { type: "spring", visualDuration: 0.5, bounce: 0.14 }
              : { type: "spring", visualDuration: 0.38, bounce: 0 }
        }
        className="w-full overflow-hidden md:hidden"
      >
        <motion.div
          initial={false}
          animate={{ opacity: isMenuOpen ? 1 : 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: isMenuOpen ? 0.28 : 0.16, ease: [0.22, 1, 0.36, 1] }
          }
          className={cn(
            "mx-3 flex flex-col items-center gap-1 border-t pt-2 pb-3",
            onLight ? "border-black/10" : "border-white/10"
          )}
        >
          {navigationItems.map((item, index) => {
            const isActive = activeSection === item.href.replace("/#", "");
            return (
              <motion.div
                key={item.name}
                initial={false}
                animate={{
                  opacity: isMenuOpen ? 1 : 0,
                  y: isMenuOpen ? 0 : -6,
                }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : isMenuOpen
                      ? {
                          duration: 0.34,
                          delay: 0.04 + index * 0.035,
                          ease: [0.22, 1, 0.36, 1],
                        }
                      : { duration: 0.16, delay: 0, ease: [0.22, 1, 0.36, 1] }
                }
                className="flex w-full"
              >
                <NavLink
                  item={item}
                  onClick={() => setIsMenuOpen(false)}
                  className={cn(
                    "w-full py-3 text-center",
                    !isActive && (onLight ? "text-panel-foreground" : "text-white/90")
                  )}
                />
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>
    </nav>
  );

  return (
    <>
      {isMenuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setIsMenuOpen(false)}
          className="fixed inset-0 z-40 md:hidden"
        />
      )}
      <header className="fixed inset-x-0 top-0 z-50 flex items-start justify-center pointer-events-none px-4 pt-2.5">
        <LiquidGlass
          material="regular"
          appearance={onLight ? "light" : "dark"}
          refraction={18}
          blur={1.5}
          mode="auto"
          interactive={false}
          className={cn(
            "pointer-events-auto w-[min(56rem,calc(100vw-2rem))] !rounded-[32px] md:!rounded-full px-2 py-1 transition-colors duration-300",
            onLight
              ? "border border-black/10 shadow-[0_8px_30px_rgb(0,0,0,0.06)]"
              : "border border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.25)]"
          )}
        >
          {content}
        </LiquidGlass>
      </header>

      {/* z-30 stays below the z-40 top-menu backdrop so tapping outside closes the menu */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-center gap-2.5 pointer-events-none px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] md:hidden">
        <LiquidGlass
          material="regular"
          appearance={onLightBottom ? "light" : "dark"}
          refraction={18}
          blur={1.5}
          mode="auto"
          interactive={false}
          className={cn(
            "pointer-events-auto !rounded-full p-1.5 transition-colors duration-300",
            onLightBottom
              ? "border border-black/10 shadow-[0_8px_30px_rgb(0,0,0,0.08)]"
              : "border border-white/15 shadow-[0_12px_32px_rgb(0,0,0,0.45)]"
          )}
        >
          <nav aria-label="Quick navigation" className="grid min-w-[216px] grid-cols-2 gap-1">
            {[
              {
                label: "Projects",
                href: "/projects",
                icon: FolderKanban,
                active: pathname.startsWith("/projects") || (pathname === "/" && activeSection === "projects"),
              },
              {
                label: "Certificates",
                href: "/certificate",
                icon: Award,
                active: pathname.startsWith("/certificate") || (pathname === "/" && activeSection === "certificates"),
              },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <Link
                  key={tab.label}
                  href={tab.href}
                  aria-current={tab.active ? "page" : undefined}
                  onClick={() => setIsMenuOpen(false)}
                  className={cn(
                    "flex min-h-[52px] flex-col items-center justify-center gap-0.5 rounded-full px-4 py-1.5 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 motion-reduce:transition-none",
                    onLightBottom ? "focus-visible:ring-panel-foreground" : "focus-visible:ring-primary",
                    tab.active
                      ? onLightBottom
                        ? "bg-black/10 text-panel-foreground"
                        : "bg-white/12 text-primary"
                      : onLightBottom
                        ? "text-panel-foreground/80 hover:bg-black/5 hover:text-panel-foreground"
                        : "text-white/80 hover:bg-white/8 hover:text-white"
                  )}
                >
                  <Icon className="h-[18px] w-[18px]" aria-hidden />
                  <span className="font-mono text-[11px] font-medium leading-none tracking-wide">
                    {tab.label}
                  </span>
                </Link>
              );
            })}
          </nav>
        </LiquidGlass>

        <LiquidGlass
          material="regular"
          appearance={onLightBottom ? "light" : "dark"}
          refraction={18}
          blur={1.5}
          mode="auto"
          interactive={false}
          className={cn(
            "pointer-events-auto !rounded-full p-1.5 transition-colors duration-300",
            onLightBottom
              ? "border border-black/10 shadow-[0_8px_30px_rgb(0,0,0,0.08)]"
              : "border border-white/15 shadow-[0_12px_32px_rgb(0,0,0,0.45)]"
          )}
        >
          <Link
            href="/#contact"
            aria-label="Let's Collaborate"
            aria-current={pathname === "/" && activeSection === "contact" ? "page" : undefined}
            onClick={() => setIsMenuOpen(false)}
            className={cn(
              "flex h-[52px] w-[52px] items-center justify-center rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 motion-reduce:transition-none",
              onLightBottom ? "focus-visible:ring-panel-foreground" : "focus-visible:ring-primary",
              pathname === "/" && activeSection === "contact"
                ? onLightBottom
                  ? "bg-black/10 text-panel-foreground"
                  : "bg-white/12 text-primary"
                : onLightBottom
                  ? "text-panel-foreground/85 hover:bg-black/5 hover:text-panel-foreground"
                  : "text-white/85 hover:bg-white/8 hover:text-white"
            )}
          >
            <Mail className="h-[19px] w-[19px]" aria-hidden />
          </Link>
        </LiquidGlass>
      </div>
    </>
  );
}
