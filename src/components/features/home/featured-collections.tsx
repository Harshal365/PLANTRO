'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function FeaturedCollections() {
  return (
    <section className="py-8 md:py-10 bg-cream/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 items-center">
          {/* Left Image - Plants */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1"
          >
            <Link href="/shop/plants" className="group relative overflow-hidden rounded-2xl aspect-square card-hover">
              <div className="absolute inset-0 bg-gradient-to-br from-forest/30 to-forest/10 z-10" />
              <img
                src="/images/Aglaonema-Lipstick-Plant.png"
                alt="Bring Your Space to Life"
                className="w-full h-full object-cover img-zoom"
              />
            </Link>
          </motion.div>

          {/* Center Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="order-1 lg:order-2 text-center space-y-6 py-8"
          >
            <div>
              <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Featured Collections
              </h3>
              <p className="text-base md:text-lg text-muted-foreground max-w-lg mx-auto">
                Discover our curated collections of premium plants and quality seeds to transform your space.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/shop/plants">
                <Button
                  size="lg"
                  className="bg-forest hover:bg-forest-dark text-primary-foreground btn-hover-lift group w-full sm:w-auto"
                >
                  SHOP PLANTS
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="/shop/seeds">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-forest text-forest hover:bg-forest hover:text-primary-foreground btn-hover-lift group w-full sm:w-auto"
                >
                  SHOP SEEDS
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Right Image - Seeds */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="order-3"
          >
            <Link href="/shop/seeds" className="group relative overflow-hidden rounded-2xl aspect-square card-hover">
              <div className="absolute inset-0 bg-gradient-to-br from-sage/30 to-sage/10 z-10" />
              <img
                src="/images/Coriander-seeds.png"
                alt="Grow From the Very Beginning"
                className="w-full h-full object-cover img-zoom"
              />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
