"use client";

import { useCallback } from "react";
import { useCampaign } from "../hooks/useCampaign";
import { useVote } from "../hooks/useVote";
import { BoostCampaignHeader } from "./BoostCampaignHeader";
import { BoostSidebar } from "./BoostSidebar";
import { CampaignRoadmap } from "./CampaignRoadmap";
import { FundingProgressCard } from "./FundingProgressCard";
import { FundsDisbursementCard } from "./FundsDisbursementCard";
import { GovernanceVoteCard } from "./GovernanceVoteCard";
import { RefundStatusBanner } from "./RefundStatusBanner";

interface BoostCampaignDetailProps {
  campaignId: string;
}

export function BoostCampaignDetail({ campaignId }: BoostCampaignDetailProps) {
  const { campaign, loading, error } = useCampaign(campaignId);
  const { vote, loading: voting } = useVote(campaignId);

  const handleApprove = useCallback(async () => {
    if (!campaign?.activeProposal) return;
    await vote({ proposalId: campaign.activeProposal.id, approve: true });
  }, [campaign, vote]);

  const handleReject = useCallback(async () => {
    if (!campaign?.activeProposal) return;
    await vote({ proposalId: campaign.activeProposal.id, approve: false });
  }, [campaign, vote]);

  if (loading) {
    return (
      <div className="flex flex-1 items-center justify-center p-8 text-foreground/50">
        Loading campaign...
      </div>
    );
  }

  if (error || !campaign) {
    return (
      <div className="flex flex-1 items-center justify-center p-8 text-danger">
        {error ?? "Campaign not found"}
      </div>
    );
  }

  return (
    <div className="w-full space-y-6">
      {campaign.refundNotice ? (
        <RefundStatusBanner
          message={campaign.refundNotice.message}
          learnMoreHref={campaign.refundNotice.learnMoreHref}
        />
      ) : null}

      <BoostCampaignHeader campaign={campaign} />

      <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <FundingProgressCard campaign={campaign} />
          <CampaignRoadmap milestones={campaign.milestones} />

          {campaign.activeProposal ? (
            <GovernanceVoteCard
              proposal={campaign.activeProposal}
              onApprove={handleApprove}
              onReject={handleReject}
              voting={voting}
            />
          ) : null}

          <FundsDisbursementCard
            recipientName={campaign.disbursementRecipient.name}
            verified={campaign.disbursementRecipient.verified}
          />
        </div>

        <BoostSidebar campaign={campaign} />
      </div>
    </div>
  );
}
