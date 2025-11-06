'use client';

import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, Package, ShoppingBag } from 'lucide-react';

import { motion } from 'framer-motion';
import { AddProductForm } from './add-product-form';
import { SellerProducts } from './seller-products';
import { SellerOrders } from './seller-orders';
import { ProductValue } from '@/lib/schema';

export function SellerDashboard({ products }: { products?: ProductValue[] }) {
  const [activeTab, setActiveTab] = useState('products');
  const [showAddProduct, setShowAddProduct] = useState(false);

  return (
    <div className="min-h-screen bg-background py-12 md:px-8 pt-24 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-2">
            <h1 className="font-serif text-4xl font-bold text-foreground">
              Seller Dashboard
            </h1>
            <button
              onClick={() => setShowAddProduct(!showAddProduct)}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
            >
              <Plus className="w-5 h-5" />
              Add Product
            </button>
          </div>
          <p className="text-muted-foreground">
            Manage your products, inventory, and orders
          </p>
        </motion.div>

        {/* Add Product Form */}
        {showAddProduct && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-8"
          >
            <AddProductForm onClose={() => setShowAddProduct(false)} />
          </motion.div>
        )}

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="products" className="flex items-center gap-2">
              <Package className="w-4 h-4" />
              My Products
            </TabsTrigger>
            <TabsTrigger value="orders" className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4" />
              Orders
            </TabsTrigger>
          </TabsList>

          <TabsContent value="products" className="space-y-6">
            <SellerProducts products={products} />
          </TabsContent>

          <TabsContent value="orders" className="space-y-6">
            <SellerOrders />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
