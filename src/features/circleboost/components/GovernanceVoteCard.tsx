"use client";

import { Check, X } from "lucide-react";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { formatNgn } from "@/shared/utils/format-ngn";
import type { GovernanceProposal } from "../circleboost.types";

interface GovernanceVoteCardProps {
  proposal: GovernanceProposal;
  onApprove?: () => void;
  onReject?: () => void;
  voting?: boolean;
}

export function GovernanceVoteCard({
  proposal,
  onApprove,
  onReject,
  voting = false,
}: GovernanceVoteCardProps) {
  return (
    <Card className="border-primary/20 bg-primary-soft/30">
      <p className="text-xs font-semibold uppercase tracking-widest text-primary">
        Governance Consensus Required
      </p>
      <h3 className="mt-2 text-lg font-semibold text-foreground">{proposal.title}</h3>
      <p className="mt-2 text-sm text-foreground/60">
        Your weight{" "}
        <span className="font-semibold text-foreground">
          {proposal.userWeightPercent}% ({formatNgn(proposal.userAmountNgn)})
        </span>
      </p>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <Button
          variant="success"
          size="lg"
          className="w-full"
          onClick={onApprove}
          disabled={voting}
        >
          <Check className="h-4 w-4" />
          Approve
        </Button>
        <Button
          variant="outline"
          size="lg"
          className="w-full border-danger text-danger hover:bg-danger-soft"
          onClick={onReject}
          disabled={voting}
        >
          <X className="h-4 w-4" />
          Reject
        </Button>
      </div>
    </Card>
  );
}
