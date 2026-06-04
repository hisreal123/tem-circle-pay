import { AjoCircleDetail } from "@/features/ajo/components/AjoCircleDetail";

interface AjoCirclePageProps {
  params: Promise<{ id: string }>;
}

export default async function AjoCirclePage({ params }: AjoCirclePageProps) {
  const { id } = await params;
  return <AjoCircleDetail circleId={id} />;
}
