import { AdDetailView } from '@/views/ad-detail';

interface AdPageProps {
  params: Promise<{ id: string }>;
}

export default async function AdPage({ params }: AdPageProps) {
  const { id } = await params;
  return <AdDetailView id={id} />;
}
