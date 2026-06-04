"use client";

import { useVaults } from "../hooks/useVaults";
import { ActiveVaultCard } from "./ActiveVaultCard";
import { CompletedVaultRow } from "./CompletedVaultRow";
import { VaultTypeInfoBanners } from "./VaultTypeInfoBanners";
import { VaultsPageHeader } from "./VaultsPageHeader";

export function VaultsPage() {
  const { data, loading } = useVaults();

  if (loading || !data) {
    return (
      <div className="flex flex-1 items-center justify-center p-8 text-foreground/50">
        Loading vaults...
      </div>
    );
  }

  return (
    <div className="w-full space-y-6">
      <VaultsPageHeader />
      <VaultTypeInfoBanners items={data.typeInfo} />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {data.activeVaults.map((vault) => (
          <ActiveVaultCard key={vault.id} vault={vault} />
        ))}
      </div>

      {data.completedVaults.length > 0 ? (
        <section className="space-y-3">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-foreground/50">
            Completed Vaults
          </h2>
          <div className="space-y-3">
            {data.completedVaults.map((vault) => (
              <CompletedVaultRow key={vault.id} vault={vault} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
