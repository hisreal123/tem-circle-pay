export enum CircleState {
  Pending = "pending",
  Active = "active",
  Completed = "completed",
  Cancelled = "cancelled",
}

export enum MemberState {
  Active = "active",
  Debt = "debt",
  Grace = "grace",
  Completed = "completed",
  Evicted = "evicted",
}

export type AjoCircleState = `${CircleState}`;
export type AjoMemberState = `${MemberState}`;
export type CycleInterval = "weekly" | "biweekly" | "monthly";
