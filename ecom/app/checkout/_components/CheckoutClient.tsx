'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { CartItem } from '@/lib/types';
import {
  AddressFormState,
  initiatePayment,
  Item,
  paywithEsewa,
  placeOrder,
} from '@/app/action/order.action';

type PaymentMethod = 'cod' | 'esewa';

export default function CheckoutClient({ cart }: { cart: CartItem[] }) {
  const [items] = useState<CartItem[]>(cart);

  const [address, setAddress] = useState<AddressFormState>({
    street: '',
    city: '',
    state: '',
    country: '',
    zipCode: '',
  });
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');

  const subtotal = useMemo(
    () =>
      items.reduce(
        (total, item) => total + item.product.price * item.quantity,
        0
      ),
    [items]
  );

  const handlePlaceOrder = async () => {
    console.log('Placing order with details:', {
      address,
      paymentMethod,
      items,
      subtotal,
    });

    // Map CartItem[] → Item[]
    const mappedItems: Item[] = items.map((item) => ({
      productId: item.productId,
      quantity: item.quantity,
      note: 'No special instructions',
    }));

    const data: {
      address: AddressFormState;
      items: Item[];
      type: string;
    } = {
      address,
      items: mappedItems,
      type: 'CASH_ON_DELIVERY',
    };

    const res = await placeOrder(data);

    console.log('Order response:', res);
  };

  const handlePayWithEsewa = async () => {
    // Create a form dynamically
    // const resp = await paywithEsewa({
    //   token: '8n4djreWsB/0yuYaRJclvr6WP0jyppRJ2nA3cJlWuA8=',
    // });
    // console.log(resp);

    const mappedItems: Item[] = items.map((item) => ({
      productId: item.productId,
      quantity: item.quantity,
      note: 'No special instructions',
    }));

    const data: {
      address: AddressFormState;
      items: Item[];
      type: string;
    } = {
      address,
      items: mappedItems,
      type: 'ESEWA',
    };
    await placeOrder(data).then((d) => {
      const form = document.createElement('form');
      form.method = 'POST';
      form.action = 'https://rc-epay.esewa.com.np/api/epay/main/v2/form';

      // Payment data
      const data = {
        amount: String(d.data.data.payment.amount),
        tax_amount: String(d.data.data.payment.tax_amount),
        total_amount: String(d.data.data.payment.total_amount),
        transaction_uuid: d.data.data.payment.transaction_uuid,
        product_code: d.data.data.payment.product_code,
        product_service_charge: '0',
        product_delivery_charge: '0',
        success_url: `${process.env.NEXT_PUBLIC_FRONTEND_URL}/checkout`,
        failure_url: 'https://developer.esewa.com.np/failure',
        signed_field_names: 'total_amount,transaction_uuid,product_code',
        signature: d.data.data.payment.signature,
      };

      // Append all fields to form
      Object.entries(data).forEach(([key, value]) => {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = key;
        input.value = value;
        form.appendChild(input);
      });

      document.body.appendChild(form);
      console.log(data);

      form.submit();
    });
  };

  if (!items || items.length === 0) {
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
      {/* Items (same as cart list) */}
      <div className='lg:col-span-2 space-y-4'>
        {items.map((item) => (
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
                ${item.product.price.toFixed(2)} × {item.quantity}
              </p>
            </div>

            <div className='w-24 text-right font-medium text-foreground'>
              ${(item.product.price * item.quantity).toFixed(2)}
            </div>
          </div>
        ))}
      </div>

      {/* Summary + Address + Payment */}
      <aside className='bg-card border border-border rounded-lg p-6 h-fit space-y-6'>
        <div>
          <h2 className='font-serif text-xl font-bold text-foreground mb-4'>
            Summary
          </h2>
          <div className='flex items-center justify-between text-foreground mb-2'>
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className='flex items-center justify-between text-muted-foreground'>
            <span>Shipping</span>
            <span>Calculated at checkout</span>
          </div>
        </div>

        <div>
          <h3 className='font-serif text-lg font-semibold text-foreground mb-3'>
            Shipping Address
          </h3>
          <div className='space-y-3'>
            <input
              type='text'
              placeholder='Street'
              value={address.street}
              onChange={(e) =>
                setAddress((a) => ({ ...a, street: e.target.value }))
              }
              className='w-full bg-background border border-border rounded-md px-3 py-2 text-foreground'
            />
            <input
              type='text'
              placeholder='City'
              value={address.city}
              onChange={(e) =>
                setAddress((a) => ({ ...a, city: e.target.value }))
              }
              className='w-full bg-background border border-border rounded-md px-3 py-2 text-foreground'
            />
            <input
              type='text'
              placeholder='State / Province'
              value={address.state}
              onChange={(e) =>
                setAddress((a) => ({ ...a, state: e.target.value }))
              }
              className='w-full bg-background border border-border rounded-md px-3 py-2 text-foreground'
            />
            <input
              type='text'
              placeholder='Country'
              value={address.country}
              onChange={(e) =>
                setAddress((a) => ({ ...a, country: e.target.value }))
              }
              className='w-full bg-background border border-border rounded-md px-3 py-2 text-foreground'
            />
            <input
              type='text'
              placeholder='ZIP / Postal Code'
              value={address.zipCode}
              onChange={(e) =>
                setAddress((a) => ({ ...a, zipCode: e.target.value }))
              }
              className='w-full bg-background border border-border rounded-md px-3 py-2 text-foreground'
            />
          </div>
        </div>

        <div>
          <h3 className='font-serif text-lg font-semibold text-foreground mb-3'>
            Payment Method
          </h3>
          <div className='space-y-2'>
            <label className='flex items-center gap-2 cursor-pointer'>
              <input
                type='radio'
                name='payment'
                checked={paymentMethod === 'cod'}
                onChange={() => setPaymentMethod('cod')}
              />
              <span className='text-foreground'>Cash on Delivery</span>
            </label>
            <label className='flex items-center gap-2 cursor-pointer'>
              <input
                type='radio'
                name='payment'
                checked={paymentMethod === 'esewa'}
                onChange={() => setPaymentMethod('esewa')}
              />
              <span className='text-foreground'>Pay with eSewa</span>
            </label>
          </div>
        </div>

        <div className='space-y-2'>
          <button
            onClick={
              paymentMethod === 'esewa' ? handlePayWithEsewa : handlePlaceOrder
            }
            className='w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors'
          >
            {paymentMethod === 'esewa' ? 'Pay with eSewa' : 'Place Order (COD)'}
          </button>
        </div>
      </aside>
    </div>
  );
}
