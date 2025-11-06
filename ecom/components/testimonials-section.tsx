"use client"

import { motion } from "framer-motion"
import { Star } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Margaret Chen",
    text: "I found the most beautiful Victorian mirror here. The quality and authenticity exceeded my expectations. Highly recommended!",
    rating: 5,
  },
  {
    id: 2,
    name: "James Mitchell",
    text: "Exceptional service and an incredible selection. Each piece is carefully curated and beautifully presented.",
    rating: 5,
  },
  {
    id: 3,
    name: "Sarah Williams",
    text: "The attention to detail and knowledge of the team is remarkable. They helped me find the perfect pieces for my home.",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-16 text-center"
        >
          Customer Reviews
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-card border border-border rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-muted-foreground mb-6 leading-relaxed">{testimonial.text}</p>
              <p className="font-serif font-bold text-foreground">{testimonial.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
