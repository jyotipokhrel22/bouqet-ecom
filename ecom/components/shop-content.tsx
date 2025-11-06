'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, XCircle } from 'lucide-react';
import { ProductCard } from './product-card';
import { ProductDetailModal } from './product-detail-modal';
import { ProductValue } from '@/lib/schema';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const priceRanges = [
  { label: 'All Prices', min: 0, max: Number.POSITIVE_INFINITY },
  { label: 'Under $300', min: 0, max: 300 },
  { label: '$300 - $600', min: 300, max: 600 },
  { label: 'Over $600', min: 600, max: Number.POSITIVE_INFINITY },
];

const sortOptions = [
  { label: 'Newest', value: 'newest' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Name: A to Z', value: 'name-asc' },
];

export function ShopContent({
  products,
  categories,
  pagination,
  filters,
}: {
  products: ProductValue[];
  categories: { category: string }[];
  pagination?:
    | {
        page: number;
        limit: number;
        total: number;
      }
    | undefined;
  filters: string;
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPriceRange, setSelectedPriceRange] = useState(priceRanges[0]);
  const [sortBy, setSortBy] = useState('newest');
  const [selectedProduct, setSelectedProduct] = useState<
    (typeof products)[0] | null
  >(null);

  const filteredAndSortedProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      const categoryMatch =
        selectedCategory === 'All' || product.category === selectedCategory;
      const priceMatch =
        product.price >= selectedPriceRange.min &&
        product.price <= selectedPriceRange.max;
      return categoryMatch && priceMatch;
    });

    switch (sortBy) {
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return filtered;
  }, [products, selectedCategory, selectedPriceRange, sortBy]);

  const clearFilters = () => {
    setSelectedCategory('All');
    setSelectedPriceRange(priceRanges[0]);
    setSortBy('newest');
  };

  return (
    <div className="pt-24 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12 text-center"
        >
          <h1 className="font-serif text-5xl sm:text-6xl font-bold text-foreground mb-3">
            Our Collection
          </h1>
          <p className="text-lg text-muted-foreground">
            Discover timeless pieces curated with craftsmanship and history.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-3 flex-wrap items-center justify-between mb-8"
        >
          <div className="flex flex-wrap gap-3 items-center">
            {/* Category */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="flex items-center gap-2 border-border hover:bg-muted/40 transition"
                >
                  <span>Category</span>
                  <ChevronDown className="w-4 h-4 opacity-70" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-48">
                {categories.map((cat) => (
                  <DropdownMenuItem
                    key={cat.category}
                    className={`cursor-pointer ${
                      selectedCategory === cat.category
                        ? 'bg-muted font-medium'
                        : ''
                    }`}
                    onClick={() => setSelectedCategory(cat.category)}
                  >
                    {cat.category}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Price */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="flex items-center gap-2 border-border hover:bg-muted/40 transition"
                >
                  <span>Price</span>
                  <ChevronDown className="w-4 h-4 opacity-70" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-48">
                {priceRanges.map((range) => (
                  <DropdownMenuItem
                    key={range.label}
                    className={`cursor-pointer ${
                      selectedPriceRange.label === range.label
                        ? 'bg-muted font-medium'
                        : ''
                    }`}
                    onClick={() => setSelectedPriceRange(range)}
                  >
                    {range.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Sort */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="flex items-center gap-2 border-border hover:bg-muted/40 transition"
                >
                  <span>Sort</span>
                  <ChevronDown className="w-4 h-4 opacity-70" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-48">
                {sortOptions.map((opt) => (
                  <DropdownMenuItem
                    key={opt.value}
                    className={`cursor-pointer ${
                      sortBy === opt.value ? 'bg-muted font-medium' : ''
                    }`}
                    onClick={() => setSortBy(opt.value)}
                  >
                    {opt.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Clear Filters */}
            {(selectedCategory !== 'All' ||
              selectedPriceRange.label !== 'All Prices' ||
              sortBy !== 'newest') && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearFilters}
                className="text-muted-foreground"
              >
                <XCircle className="w-4 h-4 mr-1" /> Clear
              </Button>
            )}
          </div>

          {/* Active Filters Badges */}
          <div className="flex flex-wrap gap-2 mt-2 sm:mt-0">
            {selectedCategory !== 'All' && (
              <Badge
                variant="secondary"
                className="text-sm px-3 py-1 rounded-full"
              >
                {selectedCategory}
              </Badge>
            )}
            {selectedPriceRange.label !== 'All Prices' && (
              <Badge
                variant="secondary"
                className="text-sm px-3 py-1 rounded-full"
              >
                {selectedPriceRange.label}
              </Badge>
            )}
            {sortBy !== 'newest' && (
              <Badge
                variant="secondary"
                className="text-sm px-3 py-1 rounded-full"
              >
                {sortOptions.find((s) => s.value === sortBy)?.label}
              </Badge>
            )}
          </div>
        </motion.div>

        {/* Result count */}
        <div className="text-right mb-6 text-sm text-muted-foreground">
          {filteredAndSortedProducts.length} items found
        </div>

        {/* Product Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {filteredAndSortedProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              onClick={() => setSelectedProduct(product)}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>

        {/* Empty state */}
        {filteredAndSortedProducts.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            No products found matching your filters.
          </div>
        )}
      </div>

      {/* Product Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
}
