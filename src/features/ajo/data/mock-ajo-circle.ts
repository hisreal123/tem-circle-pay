import { CircleState, MemberState } from "@/shared/constants/states";
import type { AjoCircleDetail } from "../ajo.types";

export const mockAjoCircleDetail: AjoCircleDetail = {
  id: "eko-savings-squad",
  circleCode: "EKO-8829-SQUAD",
  name: "Eko Savings Squad",
  state: CircleState.Active,
  contributionAmountNgn: 25_000,
  cycleInterval: "monthly",
  totalSlots: 12,
  currentCycle: 3,
  totalCycles: 12,
  totalPotNgn: 300_000,
  nextPayout: {
    memberName: "Chidi Okechukwu",
    slotNumber: 4,
  },
  nextContributionDeadline: new Date(
    Date.now() + 2 * 24 * 60 * 60 * 1000,
  ).toISOString(),
  currentUserId: "member-2",
  captainId: "member-1",
  paymentMethod: {
    brand: "Mastercard",
    last4: "4492",
  },
  safeLock: {
    reservedNgn: 50_000,
    percentOfCommitment: 20,
  },
  debtAlert: {
    hoursRemaining: 36,
    message:
      "Your contribution failed. You have 36 hours to repay or enter Grace period.",
  },
  userContribution: {
    amountNgn: 25_000,
    dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  members: [
    {
      id: "member-1",
      displayName: "Amina Yusuf",
      slotNumber: 1,
      state: MemberState.Completed,
      contributionLabel: "₦25,000 Contribution",
      isCaptain: true,
    },
    {
      id: "member-2",
      displayName: "Alex Johnson",
      slotNumber: 2,
      state: MemberState.Debt,
      contributionLabel: "₦25,000 Due Oct 12",
      isCurrentUser: true,
    },
    {
      id: "member-3",
      displayName: "Chioma Grace",
      slotNumber: 3,
      state: MemberState.Grace,
      contributionLabel: "₦25,000 Pending",
    },
    {
      id: "member-4",
      displayName: "Chidi Okechukwu",
      slotNumber: 4,
      state: MemberState.Active,
      contributionLabel: "₦25,000 Awaiting",
    },
    {
      id: "member-5",
      displayName: "David Chen",
      slotNumber: 5,
      state: MemberState.Active,
      contributionLabel: "₦25,000 Scheduled",
    },
    {
      id: "member-6",
      displayName: "Fatima Yusuf",
      slotNumber: 6,
      state: MemberState.Active,
      contributionLabel: "₦25,000 Scheduled",
    },
  ],
  activities: [
    {
      id: "1",
      message: "Sarah Aliyu paid ₦25,000",
      timestamp: "2 hours ago",
      tone: "success",
    },
    {
      id: "2",
      message: "Payout cycle #3 started",
      timestamp: "Yesterday",
      tone: "primary",
    },
    {
      id: "3",
      message: "Alex Johnson contribution failed",
      timestamp: "Yesterday",
      tone: "danger",
    },
  ],
};
