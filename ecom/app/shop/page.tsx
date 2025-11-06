import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { ShopContent } from '@/components/shop-content';
import { UserDataType } from '@/lib/types';
import { cookies } from 'next/headers';
import {
  fetchProductMeta,
  fetchPublicProducts,
} from '@/app/action/shop.action';
import { Metadata } from 'next';
import { buildQuery } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Shop - Vintage & Antique Collection',
  description:
    'Explore our curated collection of antique and vintage products across furniture, ceramics, textiles, jewelry, lighting, and accessories.',
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const filters: Record<string, string | string[]> = {};
  Object.entries(await searchParams).forEach(([key, value]) => {
    if (value !== undefined) {
      filters[key] = value;
    }
  });

  const queryString = buildQuery(filters);

  const cookieStore = await cookies();
  const rawUser = cookieStore.get('user')?.value;
  const userData = rawUser ? (JSON.parse(rawUser) as UserDataType) : null;
  const token = cookieStore.get('token')?.value ?? null;

  // Forward query params to fetch

  const [productsResponse, metaResponse] = await Promise.all([
    fetchPublicProducts(queryString),
    fetchProductMeta(),
  ]);
  const categories = [
    ...(metaResponse?.categories?.data?.data ?? []),
    { category: 'All' },
  ];

  const products = productsResponse?.data?.data?.products ?? [];
  const pagination = productsResponse.data?.pagination;

  return (
    <main className="min-h-screen bg-background">
      <Header userData={userData} token={token} />
      <ShopContent
        products={products}
        pagination={pagination}
        categories={categories}
        filters={queryString}
      />
      <Footer />
    </main>
  );
}
