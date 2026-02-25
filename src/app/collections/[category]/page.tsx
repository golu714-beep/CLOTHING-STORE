import * as React from "react";
import { getProductsByCategory, mockProducts } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { notFound } from "next/navigation";

interface CategoryPageProps {
  params: Promise<{
    category: string;
  }>
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  
  // Validate category, if it's not a known category or 'all', check if any products exist
  const products = category === 'all' 
    ? mockProducts 
    : getProductsByCategory(category as Parameters<typeof getProductsByCategory>[0]);

  if (!products || products.length === 0) {
    // If no products found for a weird URL, just render empty state rather than 404 for now
    // Or we could trigger notFound()
  }

  const title = category === 'all' ? 'All Collections' : category.replace("-", " ");

  return (
    <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8 max-w-7xl min-h-[80vh]">
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between border-b pb-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">
            {title}
          </h1>
          <p className="mt-2 text-muted-foreground font-medium">
            Explore {products.length} items in this collection.
          </p>
        </div>
        
        {/* Simple filter/sort placeholder for visual completeness */}
        <div className="mt-6 md:mt-0 flex gap-4">
          <select className="border-border bg-background text-sm rounded-md px-3 py-2 uppercase tracking-widest font-bold">
            <option>Featured</option>
            <option>Latest Drops</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
          </select>
        </div>
      </div>

      {products.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <h2 className="text-2xl font-bold uppercase tracking-tight mb-2">No items found</h2>
          <p className="text-muted-foreground">We couldn't find any products in this category.</p>
        </div>
      )}
    </div>
  );
}
