export type PublicCircleState = "active" | "funding" | "matured" | "closed";
export type MemberStatus = "pending" | "active" | "evicted";

export interface PublicCircleMember {
  id: string;
  rank: number;
  displayName: string;
  joinedDate: string;
  balanceNgn: number;
  consistencyPercent: number;
  status: MemberStatus;
  initials: string;
  avatarColor: string;
  isCurrentUser?: boolean;
}

export interface PublicCircleDetail {
  id: string;
  name: string;
  state: PublicCircleState;
  goalAmountNgn: number;
  maturityDate: string;
  totalPoolBalanceNgn: number;
  memberCount: number;
  memberLabel: string;
  monthlySaveNgn: number;
  maturityMonthsComplete: number;
  maturityMonthsTotal: number;
  estimatedYieldShareNgn: number;
  overdueAlert: {
    hoursRemaining: number;
    message: string;
  } | null;
  userContribution: {
    balanceNgn: number;
    yieldShareNgn: number;
    consistencyPercent: number;
    nextDueAmountNgn: number;
    daysUntilDeadline: number;
  };
  members: PublicCircleMember[];
  circleStability: {
    health: string;
    paidOnTimeCount: number;
    totalMembers: number;
    bars: number[];
  };
  earlyExitWarnings: string[];
  rules: string[];
  yieldCalculationSummary: string;
}

export interface ContributePayload {
  amountNgn: number;
}
