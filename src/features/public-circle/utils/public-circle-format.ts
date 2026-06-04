export function formatMaturityDate(date: string): string {
  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

export function formatJoinedDate(date: string): string {
  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "short",
  }).format(new Date(date));
}

export function getMaturityPercent(complete: number, total: number): number {
  if (total <= 0) return 0;
  return Math.min(100, Math.round((complete / total) * 100));
}
