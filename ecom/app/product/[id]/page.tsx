'use client';

import { ProductDetailPage } from '@/components/product-detail-page';

export default function ProductPage({ params }: { params: { id: string } }) {
  return (
    <main className="min-h-screen bg-background">
      <ProductDetailPage productId={params.id} />
    </main>
  );
}
