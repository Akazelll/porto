"use client";

import { useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { LiquidGlass } from "@/components/ui/apple-tahoe-liquid-glass-button";
import { cn } from "@/lib/utils";
import { MobileBottomDock } from "./MobileBottomDock";
import { FLUID_EASE, leftLinks, rightLinks } from "./navItems";
import { NavbarLink, NavbarLogo } from "./NavbarLink";
import { NavbarMobileDrawer } from "./NavbarMobileDrawer";
import { useNavbarScroll } from "./useNavbarScroll";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const pathname = usePathname();
  const { activeSection, isScrolledDown, onLight, onLightBottom } = useNavbarScroll(
    pathname,
    isMenuOpen,
    setIsMenuOpen,
    toggleRef,
  );

  const isCompactTop = isScrolledDown && !isMenuOpen;
  // Require both top & bottom bands to be light when expanded so a thin marquee never flips a dark drawer to light ink
  const effectiveOnLight = isMenuOpen ? onLight && onLightBottom : onLight;
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      {isMenuOpen && (
        <div aria-hidden="true" onClick={closeMenu} className="fixed inset-0 z-40 md:hidden" />
      )}
      <header className="fixed inset-x-0 top-0 z-50 flex items-start justify-center pointer-events-none px-4 pt-2.5">
        <LiquidGlass
          material="regular"
          appearance={effectiveOnLight ? "light" : "dark"}
          refraction={isMenuOpen ? 6 : 24}
          blur={isMenuOpen ? 10 : 0.6}
          fallbackBlur={isMenuOpen ? 22 : 11}
          dispersion={isMenuOpen ? 0 : 0.18}
          mode="auto"
          interactive={false}
          className={cn(
            "pointer-events-auto !rounded-[32px] md:!rounded-full px-2 py-1 transition-[width,color,background-color,box-shadow]",
            FLUID_EASE,
            isCompactTop
              ? "w-[calc(100vw-4.5rem)] md:w-[min(56rem,calc(100vw-2rem))]"
              : "w-[calc(100vw-2rem)] md:w-[min(68rem,calc(100vw-2rem))]",
            effectiveOnLight
              ? "shadow-[0_6px_22px_rgba(16,20,24,0.07)]"
              : "shadow-[0_10px_32px_rgba(0,0,0,0.42)]"
          )}
        >
          <nav aria-label="Main navigation" className="relative flex w-full flex-col md:flex-row md:items-center md:justify-between">
            <div className="hidden flex-1 items-center gap-0.5 py-2.5 pl-2 md:flex">
              {leftLinks.map((item) => (
                <NavbarLink
                  key={item.name}
                  item={item}
                  activeSection={activeSection}
                  onLight={onLight}
                  prefersReducedMotion={prefersReducedMotion}
                  pillGroup
                />
              ))}
            </div>
            <div className="hidden py-2.5 md:flex">
              <NavbarLogo isCompactTop={isCompactTop} onLight={onLight} onClick={closeMenu} />
            </div>
            <div className="hidden flex-1 items-center justify-end gap-0.5 py-2.5 pr-2 md:flex">
              {rightLinks.map((item) => (
                <NavbarLink
                  key={item.name}
                  item={item}
                  activeSection={activeSection}
                  onLight={onLight}
                  prefersReducedMotion={prefersReducedMotion}
                  pillGroup
                />
              ))}
            </div>

            <NavbarMobileDrawer
              isMenuOpen={isMenuOpen}
              isCompactTop={isCompactTop}
              onLight={effectiveOnLight}
              activeSection={activeSection}
              prefersReducedMotion={prefersReducedMotion}
              toggleRef={toggleRef}
              onToggle={() => setIsMenuOpen((open) => !open)}
              onClose={closeMenu}
            />
          </nav>
        </LiquidGlass>
      </header>

      <MobileBottomDock
        pathname={pathname}
        activeSection={activeSection}
        isCompactDock={isScrolledDown}
        onLightBottom={onLightBottom}
        prefersReducedMotion={prefersReducedMotion}
        onNavigate={closeMenu}
      />
    </>
  );
}
