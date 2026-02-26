"use client";

import * as React from "react";
import { notFound } from "next/navigation";
import { getProductById } from "@/lib/data";
import { useCartStore } from "@/store/useCartStore";
import { motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, ArrowLeft, Heart, Share2 } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner"; // Ensure we install sonner

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // We use React.use to unwrap the params promise in Next 15+
  const { id } = React.use(params);
  const product = getProductById(id);
  const addItem = useCartStore((state) => state.addItem);

  const [quantity, setQuantity] = React.useState(1);
  const [selectedSize, setSelectedSize] = React.useState<string | null>(null);

  if (!product) {
    notFound();
  }

  // Auto-select size if there's only one (e.g., OS for accessories)
  React.useEffect(() => {
    if (product?.sizes && product.sizes.length === 1) {
      setSelectedSize(product.sizes[0]);
    }
  }, [product]);

  const handleAddToCart = () => {
    if (product.sizes.length > 0 && !selectedSize) {
      // In a real app we'd use a toast library here
      alert("Please select a size before adding to cart.");
      return;
    }

    addItem({
      id: `${product.id}-${selectedSize || 'os'}`, // Unique ID based on size
      name: `${product.name} ${selectedSize ? `(${selectedSize})` : ''}`,
      price: product.price,
      quantity: quantity,
      image: product.images[0],
    });

    // Provide immediate feedback (fallback to alert if sonner isn't ready)
    if(typeof toast !== 'undefined') {
       toast.success(`Added ${quantity} ${product.name} to cart.`);
    } else {
       alert(`Added ${quantity} ${product.name} to cart.`);
    }
  };

  const decreaseQuantity = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const increaseQuantity = () => {
    setQuantity(quantity + 1);
  };

  return (
    <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8 max-w-7xl">
      {/* Breadcrumbs */}
      <nav className="mb-8 hidden sm:flex items-center text-sm font-medium text-muted-foreground">
        <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
        <span className="mx-2">/</span>
        <Link href={`/collections/${product.category}`} className="hover:text-foreground transition-colors uppercase">
          {product.category}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-foreground">{product.name}</span>
      </nav>

      {/* Mobile Back Button */}
      <Link href={`/collections/${product.category}`} className="inline-flex sm:hidden items-center text-sm font-bold mb-6 hover:text-primary transition-colors uppercase tracking-widest">
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to {product.category}
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
        {/* Product Images (Left Side) */}
        <div className="space-y-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="aspect-[4/5] md:aspect-[3/4] w-full overflow-hidden rounded-2xl bg-muted border border-border sticky top-24"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.images[0]}
              alt={product.name}
              className="h-full w-full object-cover object-center"
            />
            {product.isNewArrival && (
              <div className="absolute top-4 left-4 z-10 flex px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider shadow-sm">
                New Arrival
              </div>
            )}
          </motion.div>
        </div>

        {/* Product Details (Right Side) */}
        <div className="flex flex-col pt-4 md:pt-10">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4">
              {product.name}
            </h1>
            <p className="text-2xl font-bold tracking-tight mb-6">
              ₹{product.price.toLocaleString("en-IN")}
            </p>
            <div className="prose prose-sm dark:prose-invert max-w-none mb-8 text-muted-foreground text-base">
              <p>{product.description}</p>
            </div>
            
            <div className="h-px w-full bg-border my-8" />

            {/* Size Selector */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mb-8">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-sm font-bold uppercase tracking-widest">Select Size</h3>
                  <button className="text-sm font-medium text-muted-foreground underline decoration-dotted underline-offset-4 hover:text-foreground transition-colors">
                    Size Guide
                  </button>
                </div>
                <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`
                        flex h-12 items-center justify-center rounded-md border text-sm font-bold transition-all
                        ${
                          selectedSize === size
                            ? "border-foreground bg-foreground text-background shadow-md"
                            : "border-border bg-background hover:border-foreground/50"
                        }
                      `}
                    >
                      {size}
                    </button>
                  ))}
                </div>
                {!selectedSize && product.sizes.length > 1 && (
                  <p className="text-destructive text-sm mt-2 font-medium">Please select a size</p>
                )}
              </div>
            )}

            {/* Quantity & Add to Cart */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="flex items-center justify-between border border-border rounded-full h-14 w-full sm:w-1/3 px-2 bg-background">
                <button
                  onClick={decreaseQuantity}
                  className="p-3 text-muted-foreground hover:text-foreground transition-colors rounded-full hover:bg-muted"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="font-bold text-lg w-8 text-center">{quantity}</span>
                <button
                  onClick={increaseQuantity}
                  className="p-3 text-muted-foreground hover:text-foreground transition-colors rounded-full hover:bg-muted"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className="flex flex-1 h-14 items-center justify-center gap-2 rounded-full bg-primary px-8 text-sm font-bold uppercase tracking-widest text-primary-foreground transition-transform hover:scale-[1.02] active:scale-95 shadow-lg shadow-primary/20"
              >
                <ShoppingBag className="h-5 w-5" /> Add to Cart — ₹{(product.price * quantity).toLocaleString("en-IN")}
              </button>
            </div>

            {/* Additional Actions */}
            <div className="flex items-center gap-6 justify-center sm:justify-start pt-4">
              <button className="flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-foreground transition-colors uppercase tracking-widest">
                <Heart className="h-4 w-4" /> Add to Wishlist
              </button>
              <button className="flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-foreground transition-colors uppercase tracking-widest">
                <Share2 className="h-4 w-4" /> Share
              </button>
            </div>

            {/* Product Details Accordions (Mocked for visual) */}
            <div className="mt-12 space-y-4 border-t pt-8">
              {['Details & Fit', 'Shipping & Returns', 'Sustainability'].map((title, i) => (
                <details key={i} className="group border-b pb-4 cursor-pointer">
                  <summary className="flex items-center justify-between font-bold uppercase tracking-tight list-none">
                    {title}
                    <Plus className="h-4 w-4 transition-transform group-open:rotate-45" />
                  </summary>
                  <div className="mt-4 text-sm text-muted-foreground leading-relaxed">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.
                  </div>
                </details>
              ))}
            </div>
            
          </motion.div>
        </div>
      </div>
    </div>
  );
}
