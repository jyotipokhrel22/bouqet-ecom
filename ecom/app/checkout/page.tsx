import { apiFetch } from '@/lib/api';
import { ENDPOINTS } from '@/lib/constant';
import { CartItem } from '@/lib/types';
import CheckoutClient from './_components/CheckoutClient';

export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { data } = await apiFetch(`${ENDPOINTS.CART}`);
  const cart = data.data as CartItem[];
  console.log(searchParams);

  return (
    <main className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
      <h1 className='font-serif text-3xl font-bold text-foreground mb-6'>
        Checkout
      </h1>
      <CheckoutClient cart={cart} />
    </main>
  );
}
