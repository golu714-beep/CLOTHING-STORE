"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { useState } from "react";

const categories = [
  {
    name: "Mens",
    tagline: "The Archive",
    href: "/collections/mens",
    image: "https://i.pinimg.com/736x/c4/98/0f/c4980f2fa30eafa51b9fe04adea01d58.jpg",
    color: "from-blue-500/80",
  },
  {
    name: "Womens",
    tagline: "New Silhouettes",
    href: "/collections/womens",
    image: "https://i.pinimg.com/736x/f6/f4/9f/f6f49f093242d166b56c00e3d0b78932.jpg",
    color: "from-pink-500/80",
  },
  {
    name: "Trending",
    tagline: "Viral Fits",
    href: "/collections/trending",
    image: "https://i.pinimg.com/736x/17/0b/3c/170b3c0d9d6ec71db1404ee694ec58fb.jpg",
    color: "from-yellow-500/80",
  },
  {
    name: "Accessories",
    tagline: "Hardwared",
    href: "/collections/accessories",
    image: "https://i.pinimg.com/736x/6f/42/73/6f42733cc652defd36546fdbf409f702.jpg",
    color: "from-purple-500/80",
  },
];

export function CategoryCircles() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);



  return (
    <section className="py-24 overflow-hidden bg-zinc-950 relative border-t border-b border-white/5">
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-white drop-shadow-lg flex flex-wrap gap-2 leading-none">
              <span className="text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-white/40">Explore</span>
              <span className="italic font-serif font-light lowercase text-zinc-500 -mt-2">the</span>
              <span className="relative">
                Movement
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-indigo-500" viewBox="0 0 100 20" preserveAspectRatio="none">
                  <path d="M0 10 Q 50 20 100 10" fill="none" stroke="currentColor" strokeWidth="4" />
                </svg>
              </span>
            </h2>
            <p className="text-zinc-400 mt-6 font-medium max-w-md text-lg leading-relaxed">
              Curated categories built for the modern era of street aesthetics. Step into the new silhouette.
            </p>
          </div>
          <Link 
            href="/collections" 
            className="group hidden md:flex items-center gap-2 bg-white text-black px-6 py-3.5 rounded-full font-bold uppercase tracking-widest hover:bg-zinc-200 transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(255,255,255,0.15)] mt-6 md:mt-0"
          >
            Enter Catalog 
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <ArrowUpRight className="h-5 w-5" />
            </motion.div>
          </Link>
        </div>
        
        <div className="flex flex-col md:flex-row h-[700px] md:h-[550px] w-full gap-3 md:gap-4 group/container">
          {categories.map((category, idx) => {
            const isHovered = hoveredIndex === idx;
            const isAnyHovered = hoveredIndex !== null;
            const notHovered = isAnyHovered && !isHovered;
            
            return (
              <motion.div
                key={category.name}
                className="relative overflow-hidden rounded-[2rem] cursor-pointer bg-zinc-900 border border-white/10 shadow-2xl"
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                onTouchStart={() => setHoveredIndex(idx)}
                style={{ flex: 1 }}
                animate={{
                  flex: isHovered ? 5 : isAnyHovered ? 0.8 : 2,
                  opacity: notHovered ? 0.4 : 1,
                  filter: notHovered ? "blur(8px) grayscale(50%)" : "blur(0px) grayscale(0%)",
                }}
                transition={{ type: "spring", stiffness: 220, damping: 25, mass: 0.8 }}
              >
                <Link href={category.href} className="block w-full h-full relative">
                  
                  {/* Background Image with intense zoom effect */}
                  <motion.img
                    src={category.image}
                    alt={category.name}
                    className="absolute inset-0 w-full h-[120%] object-cover origin-center"
                    animate={{
                      y: isHovered ? "0%" : "-10%",
                      scale: isHovered ? 1.05 : 1.25,
                      filter: isHovered ? "grayscale(0%) brightness(0.9)" : "grayscale(80%) brightness(0.3)"
                    }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                  
                  {/* Dynamic Gradient Overlay */}
                  <motion.div 
                    className={`absolute inset-0 bg-gradient-to-t ${category.color} to-transparent mix-blend-overlay pointer-events-none z-10`}
                    animate={{
                      opacity: isHovered ? 0.8 : 0.0
                    }}
                    transition={{ duration: 0.4 }}
                  />
                  
                  {/* Darkening base gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none z-0" />

                  {/* Top Floating Badge */}
                  <div className="absolute top-6 right-6 hidden md:block z-20">
                    <motion.div
                      animate={{ 
                        opacity: isHovered ? 1 : 0, 
                        rotate: isHovered ? [0, 15, 0] : -45,
                        scale: isHovered ? 1 : 0.5
                      }}
                      transition={{ duration: 0.4 }}
                      className="bg-white/10 backdrop-blur-xl border border-white/20 text-white w-14 h-14 rounded-full flex items-center justify-center font-black text-xl shadow-[0_0_20px_rgba(0,0,0,0.5)]"
                    >
                      0{idx + 1}
                    </motion.div>
                  </div>

                  {/* Marquee Background Text (Only visible on hover) */}
                  <div className="absolute inset-y-0 right-[-50%] w-[200%] overflow-hidden pointer-events-none flex items-center opacity-[0.03] z-10">
                    <motion.div 
                      className="whitespace-nowrap text-white font-black text-[12rem] md:text-[18rem] leading-none uppercase tracking-tighter"
                      animate={{
                        x: isHovered ? ["0%", "-50%"] : "0%"
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: 20,
                        ease: "linear"
                      }}
                    >
                      {category.name} • {category.name} • {category.name} • 
                    </motion.div>
                  </div>

                  {/* Bottom Content Container */}
                  <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end pointer-events-none z-30 box-border">
                    <motion.div
                      initial={false}
                      animate={{
                        y: isHovered ? 0 : 20,
                      }}
                      transition={{ duration: 0.4, type: "spring" }}
                      className="max-w-full"
                    >
                      {/* Tagline */}
                      <motion.p 
                        className="text-white/90 font-mono text-xs md:text-sm mb-2 font-bold tracking-widest uppercase flex items-center gap-2"
                        animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : -20 }}
                      >
                        {isHovered && <Sparkles size={14} className="text-yellow-400 fill-yellow-400" />}
                        {category.tagline}
                      </motion.p>

                      {/* Main Title - Stroke to Solid effect */}
                      <h3 
                        className="text-5xl md:text-6xl lg:text-8xl font-black uppercase tracking-tighter mb-1 md:mb-2 truncate transition-all duration-500 ease-in-out"
                        style={{
                          WebkitTextStroke: isHovered ? '0px transparent' : '1.5px rgba(255,255,255,0.7)',
                          color: isHovered ? '#ffffff' : 'transparent',
                          textShadow: isHovered ? '0 10px 40px rgba(0,0,0,0.8)' : 'none'
                        }}
                      >
                        {category.name}
                      </h3>
                      
                      <motion.div
                        initial={false}
                        animate={{ 
                          opacity: isHovered ? 1 : 0,
                          height: isHovered ? "auto" : 0,
                          marginTop: isHovered ? "1.5rem" : "0px"
                        }}
                        className="overflow-hidden"
                      >
                        <div className="inline-flex items-center bg-white text-black px-6 py-3 rounded-full text-sm font-black uppercase tracking-widest hover:scale-105 transition-transform origin-left pointer-events-auto shadow-2xl">
                          Shop Now <ArrowUpRight className="ml-2 h-4 w-4" />
                        </div>
                      </motion.div>
                    </motion.div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10 md:hidden flex justify-center">
           <Link href="/collections" className="group flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-zinc-200 transition-all shadow-xl">
            Enter Catalog <ArrowUpRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
