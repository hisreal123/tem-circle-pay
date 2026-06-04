"use client";

import { useEffect, useState } from "react";
import { mockWalletData } from "../data/mock-wallet";
import type { WalletData } from "../wallet.types";

export function useWallet() {
  const [data, setData] = useState<WalletData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setData(mockWalletData);
      setLoading(false);
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  return { data, loading, error, refresh: () => {} };
}
