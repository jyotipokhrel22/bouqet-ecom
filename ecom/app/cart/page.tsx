import { apiFetch } from '@/lib/api';
import CartClient from './_components/CartClient';
import { ENDPOINTS } from '@/lib/constant';
import { CartItem } from '@/lib/types';

export default async function CartPage() {
  const { data } = await apiFetch(`${ENDPOINTS.CART}`);

  const cart = data.data as CartItem[];
  return (
    <main className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
      <h1 className='font-serif text-3xl font-bold text-foreground mb-6'>
        Your Cart
      </h1>
      {/* All client-side logic is handled in CartClient */}
      <CartClient cart={cart} />
    </main>
  );
}
