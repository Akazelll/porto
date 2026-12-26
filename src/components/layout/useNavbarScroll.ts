"use client";

import { useEffect, useState, type RefObject } from "react";
import {
  navigationItems,
  PILL_BOTTOM,
  PILL_TOP,
  SCROLL_DELTA_THRESHOLD,
  SCROLL_TOP_ZONE,
} from "./navItems";

export function useNavbarScroll(
  pathname: string,
  isMenuOpen: boolean,
  setIsMenuOpen: (open: boolean) => void,
  toggleRef: RefObject<HTMLButtonElement | null>,
) {
  const [activeSection, setActiveSection] = useState("");
  const [isScrolledDown, setIsScrolledDown] = useState(false);
  // true = pill floats over a LIGHT surface (hero card / cyan marquee) -> dark text
  const [onLight, setOnLight] = useState(false);
  const [onLightBottom, setOnLightBottom] = useState(false);

  useEffect(() => {
    const isHome = pathname === "/";
    setIsScrolledDown(false);
    if (!isHome) {
      setOnLight(false);
      setOnLightBottom(false);
    }

    const sections = isHome
      ? navigationItems
          .map((item) => ({ id: item.href.replace("/#", ""), el: document.getElementById(item.href.replace("/#", "")) }))
          .filter((s): s is { id: string; el: HTMLElement } => Boolean(s.el))
      : [];
    const lightSurfaces = isHome
      ? Array.from(document.querySelectorAll<HTMLElement>("[data-adaptive-surface]"))
      : [];

    let rafId = 0;
    let ticking = false;
    let lastY = Math.max(0, window.scrollY);

    const update = () => {
      ticking = false;
      const y = Math.max(0, window.scrollY);
      const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

      if (y <= SCROLL_TOP_ZONE) {
        setIsScrolledDown((prev) => (prev ? false : prev));
        lastY = y;
      } else if (y >= maxY - 2) {
        // ignore iOS bottom rubber-band bounce so compact chrome does not flicker expanded
        if (y - lastY >= SCROLL_DELTA_THRESHOLD) setIsScrolledDown((prev) => (prev ? prev : true));
        lastY = Math.min(y, maxY);
      } else {
        const delta = y - lastY;
        if (Math.abs(delta) >= SCROLL_DELTA_THRESHOLD) {
          const compact = delta > 0;
          setIsScrolledDown((prev) => (prev === compact ? prev : compact));
          lastY = y;
        }
      }

      if (!isHome) return;

      const scrollPosition = y + 180;
      let currentSection = "";
      for (const { id, el } of sections) {
        if (scrollPosition >= el.offsetTop && scrollPosition < el.offsetTop + el.clientHeight) {
          currentSection = id;
          break;
        }
      }
      setActiveSection((prev) => (prev === currentSection ? prev : currentSection));

      const pillMidY = (PILL_TOP + PILL_BOTTOM) / 2;
      const dockMidY = window.innerHeight - 46;
      let overLight = false;
      let overLightBottom = false;
      for (const el of lightSurfaces) {
        const r = el.getBoundingClientRect();
        if (r.top < pillMidY && r.bottom > pillMidY) overLight = true;
        if (r.top < dockMidY && r.bottom > dockMidY) overLightBottom = true;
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
  }, [isMenuOpen, setIsMenuOpen, toggleRef]);

  return { activeSection, isScrolledDown, onLight, onLightBottom };
}
