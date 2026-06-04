"use client";

import { useCallback, useState } from "react";
import type { ContributePayload } from "../ajo.types";

export function useContribute(_circleId: string) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const contribute = useCallback(async (_payload: ContributePayload) => {
    setLoading(true);
    setError(null);
    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Contribution failed");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { contribute, loading, error };
}
