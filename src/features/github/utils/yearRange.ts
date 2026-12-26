export const DEFAULT_USERNAME = "Akazelll";
export const FALLBACK_START_YEAR = 2023;
export const REVALIDATE_SECONDS = 86400;

export const LEVEL_MAP: Record<string, 0 | 1 | 2 | 3 | 4> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

export function clampLevel(level: number): 0 | 1 | 2 | 3 | 4 {
  if (level <= 0) return 0;
  if (level === 1) return 1;
  if (level === 2) return 2;
  if (level === 3) return 3;
  return 4;
}

export function buildYearRange(startYear: number, endYear: number): number[] {
  const safeStart = Math.min(startYear, endYear);
  const years: number[] = [];
  for (let y = endYear; y >= safeStart; y--) {
    years.push(y);
  }
  return years;
}
