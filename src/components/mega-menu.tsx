"use client";

import * as React from "react";
import Link from "next/link";
import { ShoppingBag, Menu, X, Settings } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { useCartStore } from "@/store/useCartStore";

export function MegaMenu() {
  const [mounted, setMounted] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const cartItems = useCartStore((state) => state.items);
  const toggleCart = useCartStore((state) => state.toggleCart);

  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  React.useEffect(() => {
    setMounted(true);
  }, []);



  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-7xl items-center mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Mobile Menu Toggle */}
        <button
          className="mr-2 md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
          <span className="sr-only">Toggle menu</span>
        </button>

        {/* Logo */}
        <div className="mr-8 flex items-center space-x-2">
          <Link href="/" className="flex items-center space-x-2">
            <span className="font-bold text-2xl tracking-tighter sm:inline-block">
              HYPER
              <span className="text-primary">.</span>
            </span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="flex-1 hidden md:flex items-center space-x-6 text-sm font-medium">
          <Link href="/collections/mens" className="transition-colors hover:text-primary">
            MENS
          </Link>
          <Link href="/collections/womens" className="transition-colors hover:text-primary">
            WOMENS
          </Link>
          <Link href="/collections/trending" className="transition-colors hover:text-primary">
            TRENDING
          </Link>
          <Link href="/collections/looks" className="transition-colors hover:text-primary">
            LOOKBOOK
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="flex flex-1 items-center justify-end space-x-4">
          <ThemeToggle />
          <Link 
            href="/settings"
            className="relative inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground h-9 w-9"
          >
            <Settings className="h-5 w-5" />
            <span className="sr-only">Settings</span>
          </Link>
          <button 
            onClick={toggleCart}
            className="relative inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground h-9 w-9"
          >
            <ShoppingBag className="h-5 w-5" />
            {mounted && totalItems > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                {totalItems}
              </span>
            )}
            <span className="sr-only">Open cart</span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t min-h-[10rem] bg-background">
          <nav className="flex flex-col space-y-4 p-4 text-sm font-medium">
            <Link href="/collections/mens" className="transition-colors hover:text-primary">
              MENS
            </Link>
            <Link href="/collections/womens" className="transition-colors hover:text-primary">
              WOMENS
            </Link>
            <Link href="/collections/trending" className="transition-colors hover:text-primary">
              TRENDING
            </Link>
            <Link href="/collections/looks" className="transition-colors hover:text-primary">
              LOOKBOOK
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
