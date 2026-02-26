"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Marquee } from "@/components/ui/marquee";
import { CategoryCircles } from "@/components/ui/category-circles";
import { ProductCarousel } from "@/components/ui/product-carousel";
import { mockProducts } from "@/lib/data";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center p-6 min-h-[85vh] overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-background via-background to-muted/20 dark:from-background dark:via-background dark:to-accent/20"></div>
        
        {/* Floating Shapes */}
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[100px]"
            animate={{
              x: [0, 50, 0],
              y: [0, 30, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute top-[60%] -right-[10%] w-[40%] h-[40%] rounded-full bg-secondary/20 blur-[100px]"
            animate={{
              x: [0, -50, 0],
              y: [0, -30, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          />
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-5xl z-10"
        >
          <motion.h1 
            className="text-6xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter uppercase leading-[0.85] mb-6"
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1, ease: "easeInOut" }}
          >
            Rules are <br /> 
            <span className="text-secondary dark:text-primary">overrated.</span>
          </motion.h1>
          
          <p className="mt-6 text-xl md:text-2xl text-muted-foreground w-full max-w-2xl mx-auto font-medium">
            Redefining streetwear for the restless. Shop the latest drops and unreleased collections before they&apos;re gone.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/collections/mens"
              className="inline-flex h-14 items-center justify-center rounded-full bg-primary px-8 text-sm font-bold uppercase tracking-widest text-primary-foreground transition-transform hover:scale-105"
            >
              Shop Mens
            </Link>
            <Link
              href="/collections/womens"
              className="inline-flex h-14 items-center justify-center rounded-full border-2 border-foreground px-8 text-sm font-bold uppercase tracking-widest transition-transform hover:bg-foreground hover:text-background"
            >
              Shop Womens
            </Link>
          </div>
        </motion.div>
      </section>

      <CategoryCircles />

      {/* Bento Box Grid */}
      <section className="container mx-auto px-4 py-16 sm:px-6 lg:px-8 max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between mb-8"
        >
          <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight">The Lookbook</h2>
          <Link href="/collections/looks" className="hidden sm:flex items-center text-sm font-bold hover:text-primary transition-colors uppercase tracking-widest">
            View All <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[300px] md:auto-rows-[400px]">
          {/* Large Featured Box */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7 }}
            whileHover={{ y: -5 }}
            className="relative md:col-span-2 row-span-1 rounded-2xl overflow-hidden group bg-muted border border-border"
          >
            <Image 
              src="https://plus.unsplash.com/premium_photo-1734201155158-e9d64b16fea0?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
              alt="Neon Nights" 
              width={800}
              height={800}
              className="absolute inset-0 h-full w-full object-cover grayscale opacity-80 transition-transform duration-700 group-hover:scale-105 group-hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent transition-opacity duration-500 z-0 text-foreground"></div>
            <div className="absolute inset-0 flex flex-col justify-end p-8 z-10 text-foreground">
              <h3 className="text-4xl font-black uppercase tracking-tighter mb-2">Neon Nights</h3>
              <p className="font-medium mb-4 max-w-md text-muted-foreground">Our latest drop featuring high-visibility streetwear built for the after hours.</p>
              <Link href="/collections/trending" className="inline-flex items-center w-fit text-sm font-bold uppercase tracking-widest hover:underline">
                Explore Drop <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </motion.div>

          {/* Small Box 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            whileHover={{ y: -5 }}
            className="relative rounded-2xl overflow-hidden group bg-accent border border-border"
          >
            <Image 
              src="https://images.unsplash.com/photo-1750857740602-107d8bc5e283?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
              alt="Accessories" 
              width={400}
              height={400}
              className="absolute inset-0 h-full w-full object-cover grayscale opacity-80 transition-transform duration-700 group-hover:scale-105 group-hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent z-0"></div>
            <div className="absolute inset-0 flex flex-col justify-between p-6 z-10">
              <span className="inline-flex w-fit px-3 py-1 rounded-full bg-foreground text-background backdrop-blur-md text-xs font-bold uppercase tracking-wider shadow-sm">Accessories</span>
              <div>
                <h3 className="text-2xl font-bold uppercase tracking-tight mb-2 text-foreground">Zero-G</h3>
                <Link href="/collections/accessories" className="inline-flex items-center text-sm font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors">
                  Shop Now <ArrowRight className="ml-1 h-3 w-3" />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Small Box 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7 }}
            whileHover={{ y: -5 }}
            className="relative rounded-2xl overflow-hidden group bg-primary/20 border border-border"
          >
            <Image 
              src="https://images.unsplash.com/photo-1604046072353-85f2101d85cb?q=80&w=435&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
              alt="Trending" 
              width={400}
              height={400}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 filter group-hover:brightness-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent z-0"></div>
            <div className="absolute inset-0 flex flex-col justify-between p-6 z-10">
              <span className="inline-flex w-fit px-3 py-1 rounded-full bg-primary/90 text-primary-foreground backdrop-blur-md text-xs font-bold uppercase tracking-wider shadow-sm">Trending</span>
              <div>
                <h3 className="text-2xl font-bold uppercase tracking-tight mb-2 text-foreground">Acid Wash</h3>
                <Link href="/collections/trending" className="inline-flex items-center text-sm font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors">
                  Shop Now <ArrowRight className="ml-1 h-3 w-3" />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Medium Box */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            whileHover={{ y: -5 }}
            className="relative md:col-span-2 row-span-1 rounded-2xl overflow-hidden group bg-secondary border border-border"
          >
            <Image 
              src="https://images.unsplash.com/photo-1559697242-a465f2578a95?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
              alt="Core Basics" 
              width={800}
              height={400}
              className="absolute inset-0 h-full w-full object-cover grayscale opacity-90 transition-transform duration-700 group-hover:scale-105 group-hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-background/60 transition-opacity duration-500 z-0 group-hover:bg-background/40"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 z-10 text-center">
              <h3 className="text-5xl font-black uppercase tracking-tighter mb-4 text-foreground">Core Basics</h3>
              <p className="font-medium mb-6 max-w-md text-muted-foreground drop-shadow-md">Everyday silhouettes elevated with premium heavyweight cotton.</p>
              <Link href="/collections/mens" className="inline-flex h-12 items-center justify-center rounded-full bg-foreground px-8 text-sm font-bold uppercase tracking-widest text-background transition-transform hover:scale-105 shadow-xl">
                Shop Essentials
              </Link>
            </div>
          </motion.div>
        </div>
        
        <div className="mt-8 sm:hidden flex justify-center">
           <Link href="/collections" className="inline-flex items-center text-sm font-bold hover:text-primary transition-colors uppercase tracking-widest">
            View All Collections <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </section>

      <ProductCarousel 
        title="Trending Drops" 
        products={mockProducts.filter(p => p.category === 'trending' || p.isNewArrival).slice(0, 6)}
        viewAllLink="/collections/trending"
      />

      <ProductCarousel 
        title="Mens Collection" 
        products={mockProducts.filter(p => p.category === 'mens').slice(0, 6)}
        viewAllLink="/collections/mens"
      />

      <ProductCarousel 
        title="Womens Collection" 
        products={mockProducts.filter(p => p.category === 'womens').slice(0, 6)}
        viewAllLink="/collections/womens"
      />
      
      <div className="pt-8">
        <Marquee items={["JOIN THE MOVEMENT", "NEVER SETTLE", "BREAK RULES", "DEFY GRAVITY"]} speed={25} />
      </div>
    </div>
  );
}
