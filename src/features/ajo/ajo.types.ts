import type { AjoCircleState, AjoMemberState, CycleInterval } from "@/shared/constants/states";

export type { AjoCircleState, AjoMemberState, CycleInterval };

export interface AjoMember {
  id: string;
  displayName: string;
  slotNumber: number;
  state: AjoMemberState;
  contributionLabel: string;
  isCurrentUser?: boolean;
  isCaptain?: boolean;
}

export interface CircleActivityItem {
  id: string;
  message: string;
  timestamp: string;
  tone: "success" | "primary" | "danger";
}

export interface AjoCircleDetail {
  id: string;
  circleCode: string;
  name: string;
  state: AjoCircleState;
  contributionAmountNgn: number;
  cycleInterval: CycleInterval;
  totalSlots: number;
  currentCycle: number;
  totalCycles: number;
  totalPotNgn: number;
  nextPayout: {
    memberName: string;
    slotNumber: number;
  };
  nextContributionDeadline: string;
  currentUserId: string;
  captainId: string;
  paymentMethod: {
    brand: string;
    last4: string;
  };
  safeLock: {
    reservedNgn: number;
    percentOfCommitment: number;
  };
  debtAlert: {
    hoursRemaining: number;
    message: string;
  } | null;
  userContribution: {
    amountNgn: number;
    dueDate: string;
  };
  members: AjoMember[];
  activities: CircleActivityItem[];
}

export interface ContributePayload {
  amountNgn: number;
}

/** @deprecated Use AjoCircleDetail */
export type AjoCircle = AjoCircleDetail;
