import { VaultDetail } from "@/features/vault";

interface VaultPageProps {
  params: Promise<{ id: string }>;
}

export default async function VaultPage({ params }: VaultPageProps) {
  const { id } = await params;
  return <VaultDetail vaultId={id} />;
}
