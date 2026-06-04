"use client";

import { useVault } from "../hooks/useVault";
import { VaultActionsPanel } from "./VaultActionsPanel";
import { VaultDetailHeader } from "./VaultDetailHeader";
import { VaultDetailsCard } from "./VaultDetailsCard";
import { VaultOverviewCard } from "./VaultOverviewCard";

interface VaultDetailProps {
  vaultId: string;
}

export function VaultDetail({ vaultId }: VaultDetailProps) {
  const { vault, loading, error } = useVault(vaultId);

  if (loading) {
    return (
      <div className="flex flex-1 items-center justify-center p-8 text-foreground/50">
        Loading vault...
      </div>
    );
  }

  if (error || !vault) {
    return (
      <div className="flex flex-1 items-center justify-center p-8 text-danger">
        {error ?? "Vault not found"}
      </div>
    );
  }

  return (
    <div className="w-full space-y-6">
      <VaultDetailHeader vault={vault} />

      <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <VaultOverviewCard vault={vault} />
          <VaultDetailsCard vault={vault} />
        </div>
        <VaultActionsPanel vault={vault} />
      </div>
    </div>
  );
}
