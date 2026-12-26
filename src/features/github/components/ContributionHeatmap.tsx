"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useMemo } from "react";
import ScrollReveal from "@/components/shared/ScrollReveal";
import type { ContributionDay, GitHubYearData } from "../types";
import { cn } from "@/lib/utils";
import {
  buildCalendarGrid,
  formatDayReadout,
  LEVEL_CLASSES,
  WEEKDAYS_FULL,
  WEEKDAYS_SHORT,
} from "../utils/calendarUtils";

interface ContributionHeatmapProps {
  yearData: GitHubYearData;
  hoveredDay: ContributionDay | null;
  pinnedDay: ContributionDay | null;
  onHoverDay: (day: ContributionDay | null) => void;
  onTogglePinDay: (day: ContributionDay) => void;
}

export function ContributionHeatmap({
  yearData,
  hoveredDay,
  pinnedDay,
  onHoverDay,
  onTogglePinDay,
}: ContributionHeatmapProps) {
  const reduceMotion = useReducedMotion();
  const calendar = useMemo(
    () => buildCalendarGrid(yearData.year, yearData.days),
    [yearData.year, yearData.days]
  );

  const displayedDay = hoveredDay ?? pinnedDay;

  return (
    <ScrollReveal variant="up" delay={0.06}>
      <div className="glass-card mt-8 rounded-2xl p-5 sm:p-8">
        <div className="overflow-x-auto pb-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={yearData.year}
              role="img"
              aria-label={`${yearData.primaryCount} ${yearData.primaryLabel.toLowerCase()} across ${yearData.activeDays} active days in ${yearData.year}.`}
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="min-w-[740px]"
              onMouseLeave={() => onHoverDay(null)}
            >
              <div className="flex gap-2.5 sm:gap-3">
                <div className="w-[30px] shrink-0 sm:w-[70px]" aria-hidden />
                <div
                  className="grid flex-1 gap-[3px] sm:gap-1"
                  style={{ gridTemplateColumns: `repeat(${calendar.weeks.length}, minmax(0, 1fr))` }}
                >
                  {calendar.monthLabels.map((m) => (
                    <span
                      key={m.month}
                      style={{ gridColumnStart: m.col + 1 }}
                      className="row-start-1 whitespace-nowrap font-mono text-[10px] font-medium tracking-wider text-muted-foreground"
                    >
                      {m.month}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-2.5 flex gap-2.5 sm:gap-3">
                <div className="grid w-[30px] shrink-0 grid-rows-7 gap-[3px] sm:w-[70px] sm:gap-1" aria-hidden>
                  {WEEKDAYS_FULL.map((label, idx) => (
                    <div key={label} className="flex items-center font-mono text-[10px] leading-none tracking-wide text-muted-foreground">
                      <span className="hidden sm:inline">{label}</span>
                      <span className="sm:hidden">{WEEKDAYS_SHORT[idx]}</span>
                    </div>
                  ))}
                </div>

                <div
                  className="grid flex-1 gap-[3px] sm:gap-1"
                  style={{ gridTemplateColumns: `repeat(${calendar.weeks.length}, minmax(0, 1fr))` }}
                >
                  {calendar.weeks.map((week, wIdx) => (
                    <div key={wIdx} className="grid grid-rows-7 gap-[3px] sm:gap-1">
                      {week.map((day, dIdx) => {
                        if (!day) {
                          return <span key={`pad-${wIdx}-${dIdx}`} className="aspect-square w-full" aria-hidden />;
                        }
                        const isPinned = pinnedDay?.date === day.date;
                        return (
                          <span
                            key={day.date}
                            onMouseEnter={() => onHoverDay(day)}
                            onClick={() => onTogglePinDay(day)}
                            className={cn(
                              "aspect-square w-full cursor-pointer rounded-[3px] border transition-transform duration-150 hover:scale-125 active:scale-110 motion-reduce:transition-none motion-reduce:hover:scale-100",
                              LEVEL_CLASSES[day.level],
                              isPinned && "ring-2 ring-foreground/80 ring-offset-1 ring-offset-background"
                            )}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-5 flex flex-col gap-3 border-t border-dashed border-white/12 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-wider text-muted-foreground">
            <span>IDLE</span>
            <div className="flex items-center gap-1" aria-hidden>
              {([0, 1, 2, 3, 4] as const).map((lvl) => (
                <span key={lvl} className={cn("h-3 w-3 rounded-[2px] border", LEVEL_CLASSES[lvl])} />
              ))}
            </div>
            <span>ACTIVE</span>
          </div>

          <p className="font-mono text-xs text-muted-foreground" aria-live="polite">
            {displayedDay ? formatDayReadout(displayedDay) : "Hover or tap a day to inspect"}
          </p>
        </div>
      </div>
    </ScrollReveal>
  );
}
