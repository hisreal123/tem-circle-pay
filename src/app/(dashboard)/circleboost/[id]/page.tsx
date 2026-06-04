import { BoostCampaignDetail } from "@/features/circleboost/components/BoostCampaignDetail";

interface BoostCampaignPageProps {
  params: Promise<{ id: string }>;
}

export default async function BoostCampaignPage({ params }: BoostCampaignPageProps) {
  const { id } = await params;
  return <BoostCampaignDetail campaignId={id} />;
}
