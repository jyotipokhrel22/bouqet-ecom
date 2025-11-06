'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { CartItem } from '@/lib/types';

export default function CartClient({ cart }: { cart: CartItem[] }) {
  const [items, setItems] = useState<CartItem[]>(cart);

  // Calculate subtotal dynamically
  const subtotal = useMemo(
    () =>
      items.reduce(
        (total, item) => total + item.product.price * item.quantity,
        0
      ),
    [items]
  );

  const updateQuantity = (id: string, quantity: number) => {
    setItems((prev) =>
      prev
        .map((it) =>
          it.id === id ? { ...it, quantity: Math.max(1, quantity) } : it
        )
        .filter((it) => it.quantity > 0)
    );

    console.log(`Updated quantity for item ${id} → ${quantity}`);
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
    console.log(`Removed item ${id}`);
  };

  const handleCheckout = () => {
    console.log('Checkout clicked. Items:', items);
  };

  if (items?.length === 0) {
    return (
      <div className='bg-card border border-border rounded-lg p-8 text-center'>
        <p className='text-muted-foreground mb-4'>Your cart is empty.</p>
        <Link
          href='/shop'
          className='inline-block px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors'
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
      <div className='lg:col-span-2 space-y-4'>
        {items?.map((item) => (
          <div
            key={item.id}
            className='flex items-center gap-4 bg-card border border-border rounded-lg p-4'
          >
            <div className='w-20 h-20 bg-muted rounded-md overflow-hidden flex items-center justify-center'>
              {item.product.images ? (
                <img
                  src={item.product.images[0]}
                  alt={item.product.name}
                  className='w-full h-full object-cover'
                />
              ) : (
                <div className='w-full h-full' />
              )}
            </div>

            <div className='flex-1'>
              <p className='font-medium text-foreground'>{item.product.name}</p>
              <p className='text-muted-foreground'>
                ${item.product.price.toFixed(2)}
              </p>
            </div>

            <div className='flex items-center gap-2'>
              <button
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                className='px-3 py-2 border border-border rounded-md hover:bg-muted'
              >
                −
              </button>
              <input
                type='number'
                min={1}
                value={item.quantity}
                onChange={(e) =>
                  updateQuantity(item.id, Number(e.target.value) || 1)
                }
                className='w-16 text-center bg-background border border-border rounded-md py-2'
              />
              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className='px-3 py-2 border border-border rounded-md hover:bg-muted'
              >
                +
              </button>
            </div>

            <div className='w-24 text-right font-medium text-foreground'>
              ${(item.product.price * item.quantity).toFixed(2)}
            </div>

            <button
              onClick={() => removeItem(item.id)}
              className='ml-2 px-3 py-2 text-red-500 hover:bg-muted rounded-md'
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      {/* Summary */}
      <aside className='bg-card border border-border rounded-lg p-6 h-fit'>
        <h2 className='font-serif text-xl font-bold text-foreground mb-4'>
          Summary
        </h2>
        <div className='flex items-center justify-between text-foreground mb-2'>
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className='flex items-center justify-between text-muted-foreground mb-6'>
          <span>Shipping</span>
          <span>Calculated at checkout</span>
        </div>
        <button
          onClick={handleCheckout}
          className='w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors'
        >
          Checkout
        </button>
      </aside>
    </div>
  );
}
