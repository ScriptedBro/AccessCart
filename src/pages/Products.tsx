/**
 * Products Page — Product listing with accessible filter panel and sort.
 * Accessibility: Landmark regions, proper heading hierarchy, filter controls
 * with labels, product count announced. Mobile filter toggle with aria-expanded.
 */
import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ProductCard";
import { FilterPanel, defaultFilters, type FilterState } from "@/components/FilterPanel";
import { products } from "@/data/products";

export default function Products() {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");

  const [filters, setFilters] = useState<FilterState>(() => ({
    ...defaultFilters,
    categories: categoryParam ? [categoryParam] : [],
  }));
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Category filter
    if (filters.categories.length > 0) {
      result = result.filter((p) => filters.categories.includes(p.category));
    }

    // Price filter
    result = result.filter(
      (p) => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
    );

    // Rating filter
    if (filters.minRating > 0) {
      result = result.filter((p) => p.rating >= filters.minRating);
    }

    // Sort
    switch (filters.sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        // "featured" — featured first, then by rating
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || b.rating - a.rating);
    }

    return result;
  }, [filters]);

  const handleClear = () => setFilters(defaultFilters);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="flex items-end justify-between mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
            {filters.categories.length === 1 ? filters.categories[0] : "All Products"}
          </h1>
          <p className="text-muted-foreground text-sm mt-1" aria-live="polite">
            {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"} found
          </p>
        </div>

        {/* Mobile filter toggle */}
        <Button
          variant="outline"
          className="lg:hidden active:scale-[0.97]"
          onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
          aria-expanded={mobileFiltersOpen}
          aria-controls="filter-panel"
        >
          {mobileFiltersOpen ? <X size={16} aria-hidden="true" /> : <SlidersHorizontal size={16} aria-hidden="true" />}
          Filters
        </Button>
      </div>

      <div className="flex gap-8">
        {/* Desktop filter sidebar */}
        <div className="hidden lg:block w-56 shrink-0" id="filter-panel">
          <FilterPanel filters={filters} onChange={setFilters} onClear={handleClear} />
        </div>

        {/* Mobile filter drawer */}
        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-label="Product filters">
            <div className="absolute inset-0 bg-black/40" onClick={() => setMobileFiltersOpen(false)} aria-hidden="true" />
            <div className="absolute right-0 top-0 bottom-0 w-80 max-w-full bg-background p-6 overflow-y-auto border-l border-border animate-in slide-in-from-right duration-200">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-semibold">Filters</h2>
                <Button variant="ghost" size="icon" onClick={() => setMobileFiltersOpen(false)} aria-label="Close filters">
                  <X size={20} aria-hidden="true" />
                </Button>
              </div>
              <FilterPanel filters={filters} onChange={setFilters} onClear={handleClear} />
            </div>
          </div>
        )}

        {/* Product grid */}
        <div className="flex-1">
          <h2 className="sr-only">Product Results</h2>
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-lg text-muted-foreground">No products match your filters.</p>
              <Button variant="outline" onClick={handleClear} className="mt-4 active:scale-[0.97]">
                Clear filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
