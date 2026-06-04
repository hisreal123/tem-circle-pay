import { Card } from "@/shared/components/ui/Card";
import { formatNgn } from "@/shared/utils/format-ngn";
import { formatVaultDate } from "../utils/vault-format";
import type { VaultDetail } from "../vault.types";

interface VaultDetailsCardProps {
  vault: VaultDetail;
}

export function VaultDetailsCard({ vault }: VaultDetailsCardProps) {
  const rows = [
    { label: "Vault type", value: vault.type === "hard_lock" ? "Hard Lock" : "Standard" },
    { label: "APY", value: `${vault.apyPercent}%` },
    { label: "Created", value: formatVaultDate(vault.createdDate) },
    ...(vault.targetAmountNgn
      ? [{ label: "Target", value: formatNgn(vault.targetAmountNgn) }]
      : []),
    ...(vault.daysRemaining
      ? [{ label: "Days remaining", value: String(vault.daysRemaining) }]
      : []),
    ...(vault.trustPointsEarned
      ? [{ label: "Trust points earned", value: `+${vault.trustPointsEarned}` }]
      : []),
  ];

  return (
    <Card>
      <h2 className="text-lg font-semibold text-foreground">Vault Details</h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/70">{vault.description}</p>

      <dl className="mt-5 space-y-3 border-t border-border pt-4">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-3 text-sm">
            <dt className="text-foreground/50">{row.label}</dt>
            <dd className="font-medium text-foreground">{row.value}</dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}
