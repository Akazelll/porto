"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import LiquidGlass from "liquid-glass-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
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
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  // true = pill floats over a LIGHT surface (hero card / cyan marquee) → dark text
  const [onLight, setOnLight] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (pathname !== "/") {
        setOnLight(false);
        return;
      }
      const scrollPosition = window.scrollY + 180;
      let currentSection = "";
      navigationItems.forEach((item) => {
        const id = item.href.replace("/#", "");
        const section = document.getElementById(id);
        if (
          section &&
          scrollPosition >= section.offsetTop &&
          scrollPosition < section.offsetTop + section.clientHeight
        ) {
          currentSection = id;
        }
      });
      setActiveSection(currentSection);

      const lightSurfaces = document.querySelectorAll("[data-adaptive-surface]");
      let overLight = false;
      lightSurfaces.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < PILL_BOTTOM && r.bottom > PILL_TOP) overLight = true;
      });
      setOnLight(overLight);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const leftLinks = navigationItems.filter((i) => ["About", "Skills"].includes(i.name));
  const rightLinks = navigationItems.filter((i) => ["Projects", "Contact"].includes(i.name));

  // responsive: remount LiquidGlass on significant viewport width change so the
  // library's ResizeObserver + SVG displacement map regenerate at the new size
  const [vw, setVw] = useState(0);
  useEffect(() => {
    setVw(window.innerWidth);
    let t: ReturnType<typeof setTimeout>;
    const onResize = () => { clearTimeout(t); t = setTimeout(() => setVw(window.innerWidth), 200); };
    window.addEventListener("resize", onResize, { passive: true });
    return () => { clearTimeout(t); window.removeEventListener("resize", onResize); };
  }, []);

  const NavLink = ({ item }: { item: { name: string; href: string } }) => {
    const id = item.href.replace("/#", "");
    const isActive = activeSection === id;
    return (
      <Link
        href={item.href}
        aria-current={isActive ? "page" : undefined}
        className={cn(
          "rounded-full px-5 py-2 font-mono text-sm font-medium tracking-wide transition-colors duration-300 motion-reduce:transition-none",
          isActive
            ? onLight
              ? "bg-black/10 text-panel-foreground"
              : "bg-white/10 text-primary"
            : onLight
              ? "text-panel-foreground/80 hover:bg-black/5 hover:text-panel-foreground"
              : "text-white/60 hover:bg-white/10 hover:text-white"
        )}
      >
        {item.name}
      </Link>
    );
  };

  const logo = (
    <Link
      href="/"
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
    <nav className="relative flex w-full items-center justify-between">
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

      {/* mobile: logo + menu */}
      <div className="flex w-full items-center justify-between py-2.5 pl-2.5 md:hidden">
        {logo}
        <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Open menu"
              className={cn(
                "rounded-full",
                onLight ? "text-panel-foreground hover:bg-black/5" : "text-white hover:bg-white/10 hover:text-white"
              )}
            >
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[75%] bg-[#0a0e12]/95 backdrop-blur-xl">
            <SheetHeader>
              <SheetTitle className="font-display text-left text-lg text-white">
                Raga<span className="text-primary">.</span>
              </SheetTitle>
            </SheetHeader>
            <div className="mt-8 grid gap-1">
              {navigationItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsSheetOpen(false)}
                  className="rounded-xl px-4 py-3 font-mono text-sm font-medium text-white/60 transition hover:bg-white/5 hover:text-primary"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex h-20 justify-center">
      {/* overLight intentionally NOT passed: keeps the library's two bg-black shadow
          divs at opacity-0. [&>.glass]:w-full — the library's visible pill is an
          inline-flex div that shrink-wraps to content; stretching it to the root width
          aligns blur/border/shadow with the intended 56rem pill. */}
      {/* key=bucketed vw forces remount only on significant viewport changes (every 100px)
          → library re-measures + regenerates SVG displacement map at the new size */}
      <LiquidGlass
        key={Math.round(vw / 100)}
        className="pointer-events-auto w-[min(56rem,calc(100vw-2rem))] [&>div.glass]:!flex [&>div.glass]:!w-full [&>div.glass>div]:!w-full [&>div.glass]:bg-white/10 [&>div.glass]:ring-1 [&>div.glass]:ring-black/10"
        style={{ position: "fixed", top: 44, left: "50%" }}
        padding="0px"
        cornerRadius={30}
        displacementScale={48}
        blurAmount={0.12}
        saturation={150}
        aberrationIntensity={1.5}
        elasticity={0.08}
        mode="standard"
      >
        {content}
      </LiquidGlass>
    </header>
  );
}
