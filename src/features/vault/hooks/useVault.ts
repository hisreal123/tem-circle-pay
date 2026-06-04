"use client";

import { useEffect, useState } from "react";
import { mockVaultDetails } from "../data/mock-vaults";
import type { VaultDetail } from "../vault.types";

export function useVault(vaultId: string) {
  const [vault, setVault] = useState<VaultDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      const detail = mockVaultDetails[vaultId];
      if (detail) {
        setVault(detail);
        setError(null);
      } else {
        setVault(null);
        setError("Vault not found");
      }
      setLoading(false);
    }, 0);

    return () => clearTimeout(timer);
  }, [vaultId]);

  return { vault, loading, error };
}
