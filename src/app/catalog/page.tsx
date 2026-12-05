import { Suspense } from 'react';
import { CatalogView } from '@/views/catalog';

export default function CatalogPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-gray-500">Загрузка каталога...</div>}>
      <CatalogView />
    </Suspense>
  );
}
