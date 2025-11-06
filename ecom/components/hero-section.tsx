"use client"

import Link from "next/link"
import { motion } from "framer-motion"

export function HeroSection() {
  return (
    <section className="relative w-full h-screen bg-gradient-to-b from-secondary to-background pt-16 overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[url('/parchment-texture.jpg')] bg-cover" />
      </div>

      <div className="relative h-full flex flex-col items-center justify-center px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-6 text-balance">
            Timeless Treasures for Modern Homes
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground mb-8 text-balance">
            Discover curated antique and vintage collectibles that tell stories of craftsmanship and heritage
          </p>
          <Link
            href="/shop"
            className="inline-block px-8 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-colors"
          >
            Shop Now
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
