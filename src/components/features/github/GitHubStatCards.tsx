"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CalendarCheck, GitPullRequest, Terminal } from "lucide-react";
import ScrollReveal from "@/components/shared/ScrollReveal";
import { InteractiveCard } from "@/components/shared/motion/InteractiveCard";
import type { GitHubYearData } from "@/lib/github";
import { cn } from "@/lib/utils";

function RollingValue({
  value,
  year,
  className,
}: {
  value: string;
  year: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence mode="wait">
      <motion.p
        key={`${year}-${value}`}
        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className={className}
      >
        {value}
      </motion.p>
    </AnimatePresence>
  );
}

export function GitHubStatCards({ yearData }: { yearData: GitHubYearData }) {
  const cards = [
    {
      label: yearData.primaryLabel,
      value: yearData.primaryCount.toLocaleString("en-US"),
      sub: `in ${yearData.year}`,
      icon: Terminal,
      highlight: false,
    },
    {
      label: "Pull Requests",
      value: yearData.pullRequests !== null ? yearData.pullRequests.toLocaleString("en-US") : "N/A",
      sub: yearData.pullRequests !== null ? `in ${yearData.year}` : "temporarily rate-limited",
      icon: GitPullRequest,
      highlight: true,
    },
    {
      label: "Active Days",
      value: yearData.activeDays.toLocaleString("en-US"),
      sub: `in ${yearData.year}`,
      icon: CalendarCheck,
      highlight: false,
    },
  ];

  return (
    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
      {cards.map((card, i) => {
        const Icon = card.icon;
        return (
          <ScrollReveal key={card.label} variant="scale" delay={0.08 + i * 0.05}>
            <InteractiveCard maxTilt={4.5} className="h-full rounded-2xl">
              <div
                className={cn(
                  "glass-card flex h-full flex-col justify-between rounded-2xl p-6",
                  card.highlight && "!border-primary/40"
                )}
              >
                <p
                  className={cn(
                    "font-mono text-xs font-medium uppercase tracking-[0.18em]",
                    card.highlight ? "text-primary" : "text-muted-foreground"
                  )}
                >
                  {card.label}
                </p>
                <div className="mt-5 flex items-end justify-between gap-4">
                  <div>
                    <RollingValue
                      value={card.value}
                      year={yearData.year}
                      className={cn(
                        "font-display text-4xl font-bold tabular-nums tracking-tight sm:text-5xl",
                        card.highlight ? "text-primary" : "text-foreground"
                      )}
                    />
                    <p className="mt-1 font-mono text-xs text-muted-foreground">{card.sub}</p>
                  </div>
                  <span
                    className={cn(
                      "rounded-xl border p-2.5 text-primary",
                      card.highlight
                        ? "border-primary/30 bg-primary/10"
                        : "border-white/10 bg-white/[0.04]"
                    )}
                  >
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                </div>
              </div>
            </InteractiveCard>
          </ScrollReveal>
        );
      })}
    </div>
  );
}
