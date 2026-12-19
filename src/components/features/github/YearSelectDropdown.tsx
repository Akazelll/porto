"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface YearSelectDropdownProps {
  years: number[];
  selectedYear: number;
  onSelect: (year: number) => void;
}

export function YearSelectDropdown({
  years,
  selectedYear,
  onSelect,
}: YearSelectDropdownProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeOptionIndex, setActiveOptionIndex] = useState(0);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const choose = (year: number) => {
    onSelect(year);
    setMenuOpen(false);
    triggerRef.current?.focus();
  };

  const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!menuOpen) {
        setActiveOptionIndex(Math.max(0, years.indexOf(selectedYear)));
        setMenuOpen(true);
        return;
      }
      setActiveOptionIndex((prev) => {
        const step = e.key === "ArrowDown" ? 1 : -1;
        return (prev + step + years.length) % years.length;
      });
    } else if ((e.key === "Enter" || e.key === " ") && menuOpen) {
      e.preventDefault();
      const target = years[activeOptionIndex];
      if (target !== undefined) choose(target);
    }
  };

  return (
    <div ref={dropdownRef} className="relative w-fit">
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={menuOpen}
        aria-controls="github-year-listbox"
        aria-label={`Select contribution year, currently ${selectedYear}`}
        onClick={() => {
          if (!menuOpen) setActiveOptionIndex(Math.max(0, years.indexOf(selectedYear)));
          setMenuOpen((prev) => !prev);
        }}
        onKeyDown={handleTriggerKeyDown}
        className="glass-card inline-flex min-h-[44px] min-w-[116px] cursor-pointer items-center justify-between gap-3 rounded-xl px-4 py-2 font-mono text-sm font-semibold tabular-nums text-foreground transition-colors hover:!border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <span>{selectedYear}</span>
        <ChevronDown
          className={cn(
            "h-4 w-4 text-primary transition-transform duration-200 motion-reduce:transition-none",
            menuOpen && "rotate-180"
          )}
          aria-hidden
        />
      </button>

      <AnimatePresence>
        {menuOpen && (
          <motion.ul
            id="github-year-listbox"
            role="listbox"
            aria-label="Contribution year"
            initial={reduceMotion ? false : { opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card absolute left-0 top-[calc(100%+8px)] z-20 min-w-[116px] origin-top rounded-xl bg-[#0d1218]/95 p-1 shadow-[0_16px_40px_-8px_rgba(0,0,0,0.65)] sm:left-auto sm:right-0"
          >
            {years.map((year, idx) => {
              const isSelected = year === selectedYear;
              const isFocused = idx === activeOptionIndex;
              return (
                <li
                  key={year}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveOptionIndex(idx)}
                  onClick={() => choose(year)}
                  className={cn(
                    "cursor-pointer rounded-lg px-3 py-2 font-mono text-sm tabular-nums transition-colors",
                    isSelected
                      ? "bg-primary/15 font-semibold text-primary"
                      : isFocused
                        ? "bg-white/10 text-foreground"
                        : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                  )}
                >
                  {year}
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
