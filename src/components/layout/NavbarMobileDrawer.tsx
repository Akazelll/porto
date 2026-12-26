"use client";

import type { RefObject } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { FLUID_EASE, navigationItems } from "./navItems";
import { NavbarLink, NavbarLogo } from "./NavbarLink";

interface NavbarMobileDrawerProps {
  isMenuOpen: boolean;
  isCompactTop: boolean;
  onLight: boolean;
  activeSection: string;
  prefersReducedMotion: boolean;
  toggleRef: RefObject<HTMLButtonElement | null>;
  onToggle: () => void;
  onClose: () => void;
}

export function NavbarMobileDrawer({
  isMenuOpen,
  isCompactTop,
  onLight,
  activeSection,
  prefersReducedMotion,
  toggleRef,
  onToggle,
  onClose,
}: NavbarMobileDrawerProps) {
  const iconTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <>
      <div
        className={cn(
          "flex w-full items-center justify-between transition-[padding] md:hidden",
          FLUID_EASE,
          isCompactTop ? "py-0 pl-1.5 pr-0" : "py-1.5 pl-2.5 pr-3"
        )}
      >
        <NavbarLogo isCompactTop={isCompactTop} onLight={onLight} onClick={onClose} />
        <Button
          ref={toggleRef}
          type="button"
          variant="ghost"
          size="icon"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          onClick={onToggle}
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
              animate={{ opacity: isMenuOpen ? 0 : 1, rotate: isMenuOpen ? 90 : 0, scale: isMenuOpen ? 0.6 : 1 }}
              transition={iconTransition}
              className="absolute inset-0 flex items-center justify-center"
            >
              <Menu className="size-6" />
            </motion.span>
            <motion.span
              aria-hidden
              initial={false}
              animate={{ opacity: isMenuOpen ? 1 : 0, rotate: isMenuOpen ? 0 : -90, scale: isMenuOpen ? 1 : 0.6 }}
              transition={iconTransition}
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
            "mx-3 flex max-h-[calc(100dvh-7rem)] flex-col items-center gap-1 overflow-y-auto rounded-2xl border-t pt-2 pb-3",
            onLight ? "border-black/10 bg-panel/45" : "border-white/10 bg-[#0a0e12]/45"
          )}
        >
          {navigationItems.map((item, index) => {
            const isActive = activeSection === item.href.replace("/#", "");
            return (
              <motion.div
                key={item.name}
                initial={false}
                animate={{ opacity: isMenuOpen ? 1 : 0, y: isMenuOpen ? 0 : -6 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : isMenuOpen
                      ? { duration: 0.34, delay: 0.04 + index * 0.035, ease: [0.22, 1, 0.36, 1] }
                      : { duration: 0.16, delay: 0, ease: [0.22, 1, 0.36, 1] }
                }
                className="flex w-full"
              >
                <NavbarLink
                  item={item}
                  activeSection={activeSection}
                  onLight={onLight}
                  prefersReducedMotion={prefersReducedMotion}
                  onClick={onClose}
                  className={cn(
                    "flex min-h-[44px] w-full items-center justify-center py-2 text-center",
                    !isActive && (onLight ? "text-panel-foreground" : "text-white/90")
                  )}
                />
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>
    </>
  );
}
