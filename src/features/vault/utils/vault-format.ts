export function formatVaultDate(date: string): string {
  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

export function formatVaultTypeLabel(type: "standard" | "hard_lock"): string {
  return type === "hard_lock" ? "Hard Lock Vault" : "Standard Vault";
}

export function getVaultBadgeLabel(
  type: "standard" | "hard_lock",
  status: "active" | "cooling_off" | "settled",
): string {
  if (status === "cooling_off") return "Cooling Off";
  if (status === "settled") return "Settled";
  return type === "hard_lock" ? "Hard Lock" : "Standard";
}
