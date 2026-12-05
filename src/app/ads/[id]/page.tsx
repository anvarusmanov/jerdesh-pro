import { Suspense } from 'react';
import { AdDetailView } from '@/views/ad-detail';

interface AdPageProps {
  params: Promise<{ id: string }>;
}

async function AdDetailContent({ params }: AdPageProps) {
  const { id } = await params;
  return <AdDetailView id={id} />;
}

export default function AdPage({ params }: AdPageProps) {
  return (
    <Suspense fallback={<div className="max-w-5xl mx-auto p-8 text-gray-500">Загрузка объявления...</div>}>
      <AdDetailContent params={params} />
    </Suspense>
  );
}
