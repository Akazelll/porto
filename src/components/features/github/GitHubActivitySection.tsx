"use client";

import { ExternalLink } from "lucide-react";
import { useMemo, useState } from "react";
import ScrollReveal from "@/components/shared/ScrollReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import type { ContributionDay, GitHubActivityData } from "@/lib/github";
import { ContributionHeatmap } from "./ContributionHeatmap";
import { GitHubStatCards } from "./GitHubStatCards";
import { YearSelectDropdown } from "./YearSelectDropdown";

export function GitHubActivitySection({ data }: { data: GitHubActivityData | null }) {
  const [selectedYear, setSelectedYear] = useState<number>(
    data?.years[0]?.year ?? new Date().getUTCFullYear()
  );
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);
  const [pinnedDay, setPinnedDay] = useState<ContributionDay | null>(null);

  const yearData = useMemo(() => {
    if (!data || data.years.length === 0) return null;
    return data.years.find((y) => y.year === selectedYear) ?? data.years[0];
  }, [data, selectedYear]);

  if (!data || !yearData) {
    return (
      <section id="github" className="relative py-24 sm:py-32">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-16">
          <SectionHeading
            eyebrow="GitHub Activity"
            title="Yearly contributions"
            lead="Contribution history from GitHub."
          />
          <div className="glass-card mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center sm:p-8">
            <p className="text-sm text-muted-foreground sm:text-base">
              GitHub activity is temporarily unavailable right now. You can view the live contribution graph directly on GitHub.
            </p>
            <a
              href="https://github.com/Akazelll"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl border border-primary/40 bg-primary/10 px-4 py-2 font-mono text-xs font-medium text-primary transition-colors hover:bg-primary/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Open GitHub
              <ExternalLink className="h-3.5 w-3.5" aria-hidden />
            </a>
          </div>
        </div>
      </section>
    );
  }

  const sourceCaption =
    data.source === "graphql" && data.includesPrivate
      ? `Public and private GitHub activity since ${data.startYear}.`
      : `Public GitHub activity for @${data.username} since ${data.startYear}.`;

  const handleSelectYear = (year: number) => {
    setSelectedYear(year);
    setHoveredDay(null);
    setPinnedDay(null);
  };

  const handleTogglePinDay = (day: ContributionDay) => {
    setPinnedDay((prev) => (prev?.date === day.date ? null : day));
  };

  return (
    <section id="github" className="relative py-24 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-16">
        <ScrollReveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="GitHub Activity"
              title="Yearly contributions"
              lead={sourceCaption}
            />
            <YearSelectDropdown
              years={data.years.map((y) => y.year)}
              selectedYear={yearData.year}
              onSelect={handleSelectYear}
            />
          </div>
        </ScrollReveal>

        <ContributionHeatmap
          yearData={yearData}
          hoveredDay={hoveredDay}
          pinnedDay={pinnedDay}
          onHoverDay={setHoveredDay}
          onTogglePinDay={handleTogglePinDay}
        />

        <GitHubStatCards yearData={yearData} />
      </div>
    </section>
  );
}
