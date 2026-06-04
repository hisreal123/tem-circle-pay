"use client";

import { useEffect, useState } from "react";
import { mockAjoCircleDetail } from "../data/mock-ajo-circle";
import type { AjoCircleDetail } from "../ajo.types";

export function useAjoCircle(_circleId: string) {
  const [circle, setCircle] = useState<AjoCircleDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCircle(mockAjoCircleDetail);
      setLoading(false);
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  return { circle, loading, error, refresh: () => {} };
}
