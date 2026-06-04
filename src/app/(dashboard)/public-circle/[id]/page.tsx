import { PublicCircleDetail } from "@/features/public-circle";

interface PublicCirclePageProps {
  params: Promise<{ id: string }>;
}

export default async function PublicCirclePage({ params }: PublicCirclePageProps) {
  const { id } = await params;
  return <PublicCircleDetail circleId={id} />;
}
