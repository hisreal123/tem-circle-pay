"use client";

import { useEffect, useState } from "react";
import { mockPublicCircleDetail } from "../data/mock-public-circle";
import type { PublicCircleDetail } from "../public-circle.types";

export function usePublicCircle(_circleId: string) {
  const [circle, setCircle] = useState<PublicCircleDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCircle(mockPublicCircleDetail);
      setLoading(false);
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  return { circle, loading, error, refresh: () => {} };
}
