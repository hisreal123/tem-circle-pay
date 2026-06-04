"use client";

import { useEffect, useState } from "react";
import { mockCampaignDetail } from "../data/mock-campaign";
import type { CampaignDetail } from "../circleboost.types";

export function useCampaign(_campaignId: string) {
  const [campaign, setCampaign] = useState<CampaignDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCampaign(mockCampaignDetail);
      setLoading(false);
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  return { campaign, loading, error, refresh: () => {} };
}
