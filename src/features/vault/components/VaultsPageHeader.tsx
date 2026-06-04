import Link from "next/link";
import { Plus } from "lucide-react";
import clsx from "clsx";

const buttonClassName =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-white transition hover:bg-primary-hover";

export function VaultsPageHeader() {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">My Vaults</h1>
        <p className="mt-1 text-sm text-foreground/60">
          Your funds, inflation-protected and growing.
        </p>
      </div>
      <Link href="/vault/create" className={clsx(buttonClassName, "shrink-0")}>
        <Plus className="h-4 w-4" />
        New Vault
      </Link>
    </header>
  );
}
