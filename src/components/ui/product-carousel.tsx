"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { Product } from "@/lib/data";
import { useCartStore } from "@/store/useCartStore";

interface ProductCarouselProps {
  title: string;
  products: Product[];
  viewAllLink?: string;
}

export function ProductCarousel({ title, products, viewAllLink }: ProductCarouselProps) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <section className="py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight">{title}</h2>
          {viewAllLink && (
            <Link 
              href={viewAllLink} 
              className="group flex items-center text-sm font-bold transition-colors uppercase tracking-widest hover:text-primary"
            >
              View All 
              <motion.span
                className="ml-2"
                initial={{ x: 0 }}
                whileHover={{ x: 5 }}
              >
                <ArrowRight className="h-4 w-4" />
              </motion.span>
            </Link>
          )}
        </div>

        {/* CSS Native Scroll Snapping Carousel */}
        <div className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory hide-scrollbar [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              className="snap-start shrink-0 w-[280px] md:w-[320px] lg:w-[350px]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <div className="group relative rounded-xl overflow-hidden border border-border bg-card">
                {/* Image Container */}
                <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Add to Cart Overlay */}
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-[2px]">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={(e) => {
                        e.preventDefault();
                        addItem({ 
                          id: product.id, 
                          name: product.name, 
                          price: product.price, 
                          quantity: 1, 
                          image: product.images[0] 
                        });
                      }}
                      className="bg-primary text-primary-foreground flex items-center gap-2 px-6 py-3 rounded-full font-bold uppercase tracking-wider text-sm shadow-xl"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      Quick Add
                    </motion.button>
                  </div>

                  {product.badge || product.isNewArrival ? (
                    <div className="absolute top-3 left-3 bg-secondary text-secondary-foreground text-xs font-bold px-3 py-1 uppercase tracking-widest rounded-full z-10 shadow-md">
                      {product.badge || "NEW"}
                    </div>
                  ) : null}
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex justify-between items-start mb-2 gap-4">
                    <Link href={`/product/${product.id}`} className="hover:underline">
                      <h3 className="font-bold text-lg uppercase tracking-tight line-clamp-1">{product.name}</h3>
                    </Link>
                    <span className="font-bold text-lg">₹{product.price.toLocaleString("en-IN")}</span>
                  </div>
                  <p className="text-muted-foreground text-sm line-clamp-2">{product.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
