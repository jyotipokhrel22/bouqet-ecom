'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart, Share2, ChevronLeft, Star } from 'lucide-react';
import Link from 'next/link';

interface ProductDetailPageProps {
  productId: string;
}

// Mock product data - replace with actual API call
const mockProduct = {
  id: '1',
  name: 'Victorian Mahogany Chair',
  price: 450,
  category: 'Furniture',
  condition: 'Excellent',
  era: '1890s',
  material: 'Mahogany',
  description:
    'A stunning Victorian-era mahogany chair featuring intricate carved details and original upholstery. This piece showcases the craftsmanship of the late 19th century with its elegant curved back and ornate legs. Perfect for collectors or those looking to add authentic period furniture to their home.',
  images: ['/product-1.jpg', '/product-2.jpg', '/product-3.jpg'],
  seller: {
    name: 'Antique Treasures',
    rating: 4.8,
    reviews: 127,
    verified: true,
  },
  specifications: [
    { label: 'Height', value: '36 inches' },
    { label: 'Width', value: '22 inches' },
    { label: 'Depth', value: '20 inches' },
    { label: 'Weight', value: '15 lbs' },
    { label: 'Origin', value: 'England' },
  ],
  reviews: [
    {
      id: '1',
      author: 'Sarah M.',
      rating: 5,
      date: '2024-10-20',
      comment:
        'Beautiful piece! Exactly as described. Arrived safely and in perfect condition.',
    },
    {
      id: '2',
      author: 'James T.',
      rating: 5,
      date: '2024-10-15',
      comment:
        'Excellent quality. The craftsmanship is remarkable. Highly recommend!',
    },
    {
      id: '3',
      author: 'Emma L.',
      rating: 4,
      date: '2024-10-10',
      comment: 'Great piece, though shipping took a bit longer than expected.',
    },
  ],
};

export function ProductDetailPage({ productId }: ProductDetailPageProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isSaved, setIsSaved] = useState(false);

  return (
    <div className="min-h-screen bg-background py-12 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-8"
        >
          <Link
            href="/shop"
            className="flex items-center gap-2 text-accent hover:text-accent/80 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
            Back to Shop
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            {/* Main Image */}
            <div className="relative bg-muted rounded-lg overflow-hidden h-96 md:h-[500px]">
              <motion.img
                key={selectedImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                src={mockProduct.images[selectedImage]}
                alt={mockProduct.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Thumbnail Images */}
            <div className="flex gap-3">
              {mockProduct.images.map((image, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                    selectedImage === index ? 'border-accent' : 'border-border'
                  }`}
                >
                  <img
                    src={image || '/placeholder.svg'}
                    alt={`View ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Product Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* Header */}
            <div>
              <p className="text-xs font-medium text-accent uppercase tracking-wider mb-2">
                {mockProduct.category}
              </p>
              <h1 className="font-serif text-4xl font-bold text-foreground mb-4">
                {mockProduct.name}
              </h1>

              {/* Seller Info */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(mockProduct.seller.rating)
                          ? 'fill-accent text-accent'
                          : 'text-muted'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {mockProduct.seller.rating} ({mockProduct.seller.reviews}{' '}
                  reviews)
                </span>
                {mockProduct.seller.verified && (
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                    Verified Seller
                  </span>
                )}
              </div>
              <p className="text-sm text-muted-foreground">
                Sold by {mockProduct.seller.name}
              </p>
            </div>

            {/* Price */}
            <div className="border-y border-border py-6">
              <p className="text-5xl font-bold text-foreground mb-2">
                ${mockProduct.price}
              </p>
              <p className="text-sm text-muted-foreground">
                Free shipping on orders over $100
              </p>
            </div>

            {/* Specifications */}
            <div className="bg-muted/50 rounded-lg p-6">
              <h3 className="font-semibold text-foreground mb-4">
                Specifications
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {mockProduct.specifications.map((spec, index) => (
                  <div key={index}>
                    <p className="text-xs text-muted-foreground uppercase mb-1">
                      {spec.label}
                    </p>
                    <p className="font-medium text-foreground">{spec.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="font-semibold text-foreground mb-3">
                About This Item
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {mockProduct.description}
              </p>
            </div>

            {/* Condition & Era */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card border border-border rounded-lg p-4">
                <p className="text-xs text-muted-foreground uppercase mb-2">
                  Condition
                </p>
                <p className="font-semibold text-foreground">
                  {mockProduct.condition}
                </p>
              </div>
              <div className="bg-card border border-border rounded-lg p-4">
                <p className="text-xs text-muted-foreground uppercase mb-2">
                  Era
                </p>
                <p className="font-semibold text-foreground">
                  {mockProduct.era}
                </p>
              </div>
            </div>

            {/* Quantity & Actions */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-border rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 hover:bg-muted transition-colors"
                  >
                    −
                  </button>
                  <span className="px-6 py-2 font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 hover:bg-muted transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setIsSaved(!isSaved)}
                  className={`px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 ${
                    isSaved
                      ? 'bg-red-100 text-red-600 hover:bg-red-200'
                      : 'border border-border text-foreground hover:bg-muted'
                  }`}
                >
                  <Heart
                    className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`}
                  />
                  {isSaved ? 'Saved' : 'Save'}
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-6 py-3 border border-border text-foreground font-semibold rounded-lg hover:bg-muted transition-colors flex items-center justify-center gap-2"
                >
                  <Share2 className="w-5 h-5" />
                  Share
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Reviews Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-16 pt-12 border-t border-border"
        >
          <h2 className="font-serif text-3xl font-bold text-foreground mb-8">
            Customer Reviews
          </h2>

          <div className="space-y-6">
            {mockProduct.reviews.map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="bg-card border border-border rounded-lg p-6"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-semibold text-foreground">
                      {review.author}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {review.date}
                    </p>
                  </div>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < review.rating
                            ? 'fill-accent text-accent'
                            : 'text-muted'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-muted-foreground">{review.comment}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
