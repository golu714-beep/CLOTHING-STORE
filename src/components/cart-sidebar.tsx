"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import Link from "next/link";

export function CartSidebar() {
  const { isOpen, closeCart, items, removeItem, updateQuantity } = useCartStore();

  const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  // Close on Escape key
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closeCart]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-[60] bg-background/80 backdrop-blur-sm"
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 z-[70] w-full max-w-md border-l border-border bg-background p-6 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b pb-4">
              <h2 className="text-xl font-bold uppercase tracking-tight flex items-center">
                <ShoppingBag className="mr-2 h-5 w-5" /> Cart ({items.length})
              </h2>
              <button
                onClick={closeCart}
                className="rounded-full p-2 transition-colors hover:bg-muted"
                aria-label="Close cart"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto py-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                  <div className="rounded-full bg-muted p-6">
                    <ShoppingBag className="h-12 w-12 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-lg font-bold uppercase tracking-tight">Your cart is empty.</p>
                    <p className="text-sm text-muted-foreground mt-1">Looks like you haven&apos;t added anything yet.</p>
                  </div>
                  <button
                    onClick={closeCart}
                    className="mt-4 rounded-full bg-primary px-6 py-2 text-sm font-bold uppercase tracking-widest text-primary-foreground transition-transform hover:scale-105"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                <ul className="space-y-6">
                  {items.map((item) => (
                    <li key={item.id} className="flex flex-col gap-4 sm:flex-row sm:items-center">
                      <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md bg-muted border border-border">
                        {item.image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={item.image} alt={item.name} className="h-full w-full object-cover object-center" />
                        ) : (
                          <div className="h-full w-full flex items-center justify-center text-xs font-bold uppercase tracking-widest text-muted-foreground">
                            No Img
                          </div>
                        )}
                      </div>
                      
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex justify-between text-base font-bold uppercase tracking-tight">
                          <h3>{item.name}</h3>
                          <p className="ml-4">₹{item.price.toFixed(2)}</p>
                        </div>
                        
                        <div className="flex items-end justify-between text-sm mt-4">
                          <div className="flex items-center border border-border rounded-md">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="px-2 py-1 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                            >
                              <Minus className="h-4 w-4" />
                            </button>
                            <span className="px-4 font-medium">{item.quantity}</span>
                            <button
                               onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="px-2 py-1 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                            >
                              <Plus className="h-4 w-4" />
                            </button>
                          </div>
                          
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            className="font-bold text-destructive hover:underline uppercase tracking-tight text-xs"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t pt-6">
                <div className="flex justify-between text-lg font-bold uppercase tracking-tight mb-6">
                  <p>Subtotal</p>
                  <p>₹{total.toFixed(2)}</p>
                </div>
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="flex w-full items-center justify-center rounded-full bg-foreground px-6 py-4 text-sm font-bold uppercase tracking-widest text-background transition-transform hover:scale-[1.02]"
                >
                  Checkout
                </Link>
                <div className="mt-4 flex justify-center text-center text-xs text-muted-foreground">
                  <button onClick={closeCart} className="hover:text-foreground transition-colors font-medium">
                     or Continue Shopping <span aria-hidden="true">&rarr;</span>
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
