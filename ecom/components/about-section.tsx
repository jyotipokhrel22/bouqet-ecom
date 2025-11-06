"use client"

import { motion } from "framer-motion"

export function AboutSection() {
  return (
    <section id="about" className="py-20 px-4 bg-background">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-8 text-center">Our Story</h2>
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              At Antique & Vintage Collectibles, we believe that every piece has a story to tell. Our passion for
              preserving history and craftsmanship drives us to source the finest antique and vintage items from around
              the world.
            </p>
            <p>
              With over two decades of expertise, we carefully curate each collection to ensure authenticity, quality,
              and timeless beauty. From Victorian furniture to mid-century ceramics, our selections represent the finest
              examples of their era.
            </p>
            <p>
              We're committed to helping you find pieces that not only enhance your home but also connect you to the
              rich heritage and artistry of the past. Each item in our collection is a testament to the skill and
              dedication of craftspeople who came before us.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
