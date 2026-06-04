"use client";

import { useCallback, useState } from "react";
import type { ContributePayload } from "../public-circle.types";

export function useContribute(_circleId: string) {
  const [loading, setLoading] = useState(false);

  const contribute = useCallback(async (_payload: ContributePayload) => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setLoading(false);
  }, []);

  return { contribute, loading };
}
