export type CampaignState = "live" | "funding" | "completed" | "refunded" | "failed";

export type MilestoneState = "completed" | "voting" | "locked" | "pending";

export interface CampaignContributor {
  id: string;
  name: string;
  weightPercent: number;
  amountNgn: number;
  initials: string;
  avatarColor: string;
}

export interface CampaignMilestone {
  id: string;
  title: string;
  state: MilestoneState;
  voteApprovalPercent?: number;
  description?: string;
}

export interface GovernanceProposal {
  id: string;
  title: string;
  amountNgn: number;
  recipient: string;
  userWeightPercent: number;
  userAmountNgn: number;
}

export interface CampaignDetail {
  id: string;
  title: string;
  creatorName: string;
  closesAt: string;
  state: CampaignState;
  raisedNgn: number;
  targetNgn: number;
  contributorCount: number;
  daysLeft: number;
  refundNotice: {
    message: string;
    learnMoreHref: string;
  } | null;
  milestones: CampaignMilestone[];
  activeProposal: GovernanceProposal | null;
  disbursementRecipient: {
    name: string;
    verified: boolean;
  };
  contributors: CampaignContributor[];
  storeImageAlt: string;
}

export interface VotePayload {
  proposalId: string;
  approve: boolean;
}
