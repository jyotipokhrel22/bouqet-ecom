'use client';

import { ProductValue } from '@/lib/schema';
import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';

export function ProductCard({ product }: { product: ProductValue }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="group cursor-pointer h-full flex flex-col"
    >
      {/* Image Container */}
      <div className="relative overflow-hidden rounded-lg mb-4 h-64 bg-muted">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          whileHover={{ opacity: 1, y: 0 }}
          className="absolute bottom-4 right-4 p-3 bg-primary text-primary-foreground rounded-lg shadow-lg hover:bg-primary/90 transition-colors"
        >
          <ShoppingCart className="w-5 h-5" />
        </motion.button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col">
        <p className="text-xs font-medium text-accent uppercase tracking-wider mb-2">
          {product.category}
        </p>
        <h3 className="font-serif text-lg font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
          {product.name}
        </h3>
        <p className="text-2xl font-bold text-foreground mt-auto">
          ${product.price}
        </p>
      </div>
    </motion.div>
  );
}
