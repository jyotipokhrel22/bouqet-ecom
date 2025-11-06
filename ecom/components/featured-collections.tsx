"use client"
import { motion } from "framer-motion"

const collections = [
  {
    id: 1,
    name: "Victorian Furniture",
    description: "Elegant pieces from the Victorian era",
    image: "/victorian-furniture.jpg",
  },
  {
    id: 2,
    name: "Mid-Century Ceramics",
    description: "Iconic pottery and tableware",
    image: "/mid-century-ceramics.jpg",
  },
  {
    id: 3,
    name: "Vintage Textiles",
    description: "Rare rugs, tapestries, and fabrics",
    image: "/vintage-textiles.jpg",
  },
  {
    id: 4,
    name: "Antique Jewelry",
    description: "Timeless pieces with character",
    image: "/antique-jewelry.jpg",
  },
]

export function FeaturedCollections() {
  return (
    <section className="py-20 px-4 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-16 text-center"
        >
          Featured Collections
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {collections.map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-lg mb-4 h-64 bg-muted">
                <img
                  src={collection.image || "/placeholder.svg"}
                  alt={collection.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-serif text-xl font-bold text-foreground mb-2">{collection.name}</h3>
              <p className="text-muted-foreground text-sm">{collection.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
