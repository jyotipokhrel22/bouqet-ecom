'use client';

import { addToCart } from '@/app/action/shop.action';
import { ProductValue } from '@/lib/schema';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingCart, Eye } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';

export function ProductDetailModal({
  product,
  onClose,
}: {
  product: ProductValue;
  onClose: () => void;
}) {
  const handleAddCart = (productId: string, quantity: number) => async () => {
    await addToCart({ productId, quantity });
    try {
      const key = 'cart';
      const raw =
        typeof window !== 'undefined' ? localStorage.getItem(key) : null;
      const existing = raw ? (JSON.parse(raw) as any[]) : [];
      const next = Array.isArray(existing) ? existing.slice() : [];
      const idx = next.findIndex((it) => it && it.id === product.id);
      if (idx >= 0) {
        next[idx] = {
          ...next[idx],
          quantity: Number(next[idx]?.quantity || 0) + quantity,
        };
      } else {
        next.push({
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.images?.[0],
          quantity,
        });
      }
      localStorage.setItem(key, JSON.stringify(next));
    } catch {}
    toast.success('Product added to cart!');
  };
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className='fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4'
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          onClick={(e) => e.stopPropagation()}
          className='bg-card rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto'
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className='absolute top-4 right-4 p-2 hover:bg-muted rounded-lg transition-colors z-10'
          >
            <X className='w-6 h-6 text-foreground' />
          </button>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-8 p-8'>
            {/* Image */}
            <div className='flex items-center justify-center bg-muted rounded-lg overflow-hidden h-96'>
              <img
                src={product.images[0]}
                alt={product.name}
                className='w-full h-full object-cover'
              />
            </div>

            {/* Details */}
            <div className='flex flex-col justify-between'>
              <div>
                <p className='text-xs font-medium text-accent uppercase tracking-wider mb-2'>
                  {product.category}
                </p>
                <h2 className='font-serif text-3xl font-bold text-foreground mb-4'>
                  {product.name}
                </h2>

                <div className='mb-6'>
                  <p className='text-4xl font-bold text-foreground mb-4'>
                    ${product.price}
                  </p>
                  <p className='text-muted-foreground leading-relaxed'>
                    {product.description}
                  </p>
                </div>

                {/* Details Grid */}
                <div className='grid grid-cols-2 gap-4 py-6 border-y border-border'>
                  <div>
                    <p className='text-xs font-medium text-muted-foreground uppercase mb-1'>
                      Era
                    </p>
                    <p className='font-serif font-bold text-foreground'>
                      {product.era}
                    </p>
                  </div>
                  <div>
                    <p className='text-xs font-medium text-muted-foreground uppercase mb-1'>
                      Condition
                    </p>
                    <p className='font-serif font-bold text-foreground'>
                      {product.condition}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className='flex gap-3 mt-8'>
                <button
                  onClick={handleAddCart(product.id, 1)}
                  className='flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-colors whitespace-nowrap'
                >
                  <ShoppingCart className='w-5 h-5 flex-shrink-0' />
                  <span className='text-sm md:text-base'>Add to Cart</span>
                </button>

                <Link
                  href={`/product/${product.id}`}
                  onClick={onClose}
                  className='flex-1 flex items-center justify-center gap-2 px-6 py-3 border border-border text-foreground font-medium rounded-lg hover:bg-muted transition-colors whitespace-nowrap'
                >
                  <Eye className='w-5 h-5 flex-shrink-0' />
                  <span className='text-sm md:text-base'>View Details</span>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
