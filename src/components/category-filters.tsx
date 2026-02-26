"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useCallback } from "react";

export function CategoryFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentSort = searchParams.get("sort") || "featured";

  const handleSortChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      const sortValue = e.target.value;
      const params = new URLSearchParams(searchParams.toString());
      
      if (sortValue === "featured") {
        params.delete("sort");
      } else {
        params.set("sort", sortValue);
      }

      router.push(`${pathname}?${params.toString()}`);
    },
    [pathname, router, searchParams]
  );

  return (
    <div className="mt-6 md:mt-0 flex gap-4">
      <select 
        className="border-border bg-background text-sm rounded-md px-3 py-2 uppercase tracking-widest font-bold shadow-sm focus:outline-none focus:ring-2 focus:ring-primary"
        value={currentSort}
        onChange={handleSortChange}
      >
        <option value="featured">Featured</option>
        <option value="latest">Latest Drops</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
      </select>
    </div>
  );
}
