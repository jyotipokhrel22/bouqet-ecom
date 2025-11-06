import { fetchSellerProducts } from '@/app/action/seller.action';
import { Header } from '@/components/header';
import { SellerDashboard } from '@/components/seller/seller-dashboard';
import { ProductValue } from '@/lib/schema';
import { UserDataType } from '@/lib/types';
import { cookies } from 'next/headers';

export default async function SellerPage() {
  const cookieStore = await cookies();
  const rawUser = cookieStore.get('user')?.value;
  const userData = rawUser ? (JSON.parse(rawUser) as UserDataType) : null;
  const token = cookieStore.get('token')?.value ?? null;

  const products = (await fetchSellerProducts()).data?.data;

  return (
    <main className="min-h-screen bg-background">
      <Header userData={userData} token={token} />
      <SellerDashboard products={products} />
    </main>
  );
}
