"use client";

import { useEffect, useState } from "react";
import { mockVaultsPageData } from "../data/mock-vaults";
import type { VaultsPageData } from "../vault.types";

export function useVaults() {
  const [data, setData] = useState<VaultsPageData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setData(mockVaultsPageData);
      setLoading(false);
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  return { data, loading };
}
