export function formatCloseDate(date: string): string {
  return new Intl.DateTimeFormat("en-NG", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}

export function getFundingPercent(raised: number, target: number): number {
  return Math.min(100, Math.round((raised / target) * 100));
}
