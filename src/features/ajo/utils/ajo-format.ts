import type { AjoMemberState } from "../ajo.types";
import { MemberState } from "@/shared/constants/states";

const cycleIntervalLabels = {
  weekly: "Weekly",
  biweekly: "Bi-weekly",
  monthly: "Monthly",
} as const;

export function formatCycleInterval(interval: keyof typeof cycleIntervalLabels): string {
  return `${cycleIntervalLabels[interval]} Contribution`;
}

const memberStateStyles: Record<AjoMemberState, string> = {
  [MemberState.Active]: "bg-emerald-50 text-emerald-700",
  [MemberState.Debt]: "bg-red-50 text-red-600",
  [MemberState.Grace]: "bg-amber-50 text-amber-700",
  [MemberState.Completed]: "bg-blue-50 text-blue-700",
  [MemberState.Evicted]: "bg-gray-100 text-gray-600",
};

const memberStateLabels: Record<AjoMemberState, string> = {
  [MemberState.Active]: "ACTIVE",
  [MemberState.Debt]: "DEBT",
  [MemberState.Grace]: "GRACE",
  [MemberState.Completed]: "COMPLETED",
  [MemberState.Evicted]: "EVICTED",
};

export function getMemberStateClass(state: AjoMemberState): string {
  return memberStateStyles[state];
}

export function getMemberStateLabel(state: AjoMemberState): string {
  return memberStateLabels[state];
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function formatCountdown(deadline: string): {
  days: number;
  hours: number;
  label: string;
  isUrgent: boolean;
} {
  const diffMs = Math.max(0, new Date(deadline).getTime() - Date.now());
  const totalHours = Math.ceil(diffMs / (1000 * 60 * 60));
  const days = Math.floor(totalHours / 24);
  const hours = totalHours % 24;
  const isUrgent = totalHours <= 72;

  if (days > 0) {
    return { days, hours, label: `${days} Days Left`, isUrgent };
  }

  return { days: 0, hours: totalHours, label: `${totalHours}h Left`, isUrgent };
}

export function formatSlotNumber(slot: number): string {
  return String(slot).padStart(2, "0");
}
