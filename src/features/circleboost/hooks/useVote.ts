"use client";

import { useCallback, useState } from "react";
import type { VotePayload } from "../circleboost.types";

export function useVote(_campaignId: string) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const vote = useCallback(async (_payload: VotePayload) => {
    setLoading(true);
    setError(null);
    try {
      await new Promise((resolve) => setTimeout(resolve, 600));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Vote failed");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { vote, loading, error };
}
