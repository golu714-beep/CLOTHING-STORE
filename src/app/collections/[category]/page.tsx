import * as React from "react";
import { getProductsByCategory, mockProducts } from "@/lib/data";
import { ProductCard } from "@/components/product-card";

import { CategoryFilters } from "@/components/category-filters";

interface CategoryPageProps {
  params: Promise<{
    category: string;
  }>;
  searchParams: Promise<{
    sort?: string;
  }>;
}
export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const { category } = await params;
  const { sort } = await searchParams || { sort: "featured" };
  
  // Validate category, if it's not a known category or 'all', check if any products exist
  const products = category === 'all' 
    ? [...mockProducts] 
    : [...getProductsByCategory(category as Parameters<typeof getProductsByCategory>[0])];

  if (sort === "price-asc") {
    products.sort((a, b) => a.price - b.price);
  } else if (sort === "price-desc") {
    products.sort((a, b) => b.price - a.price);
  } else if (sort === "latest") {
    products.sort((a, b) => {
      if (a.isNewArrival && !b.isNewArrival) return -1;
      if (!a.isNewArrival && b.isNewArrival) return 1;
      return 0;
    });
  } else {
    // Featured - Explicitly restore original mockProducts order based on id
    // Since getProductsByCategory returns a filtered slice of mockProducts in original order, 
    // simply relying on the new array spread `[...getProductsByCategory(...)]` above is actually sufficient 
    // because Next.js re-runs this component on searchParam change. 
    // The issue reported by user might be a caching or mental model issue. Let's explicitly sort by ID just in case
    // to guarantee consistent "Featured" ordering if the mockProducts array was mutated elsewhere (it shouldn't be).
    const originalOrder = mockProducts.map(p => p.id);
    products.sort((a, b) => originalOrder.indexOf(a.id) - originalOrder.indexOf(b.id));
  }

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
        
        <CategoryFilters />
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
          <p className="text-muted-foreground">We couldn&apos;t find any products in this category.</p>
        </div>
      )}
    </div>
  );
}
