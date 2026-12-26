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
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      {isMenuOpen && (
        <div aria-hidden="true" onClick={closeMenu} className="fixed inset-0 z-40 md:hidden" />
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
            "pointer-events-auto !rounded-[32px] md:!rounded-full px-2 py-1 transition-[width,color,background-color,border-color,box-shadow]",
            FLUID_EASE,
            isCompactTop
              ? "w-[calc(100vw-4.5rem)] md:w-[min(56rem,calc(100vw-2rem))]"
              : "w-[calc(100vw-2rem)] md:w-[min(68rem,calc(100vw-2rem))]",
            onLight
              ? "border border-black/10 shadow-[0_8px_30px_rgb(0,0,0,0.06)]"
              : "border border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.25)]"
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
              onLight={onLight}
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
