/**
 * FilterPanel — Accessible product filtering controls.
 * Uses fieldset/legend for grouping, proper labels on all inputs,
 * and semantic checkbox inputs for category selection.
 */
import { categories } from "@/data/products";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

export interface FilterState {
  categories: string[];
  priceRange: [number, number];
  minRating: number;
  sortBy: string;
}

interface FilterPanelProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  onClear: () => void;
  maxPrice?: number;
}

export const defaultFilters: FilterState = {
  categories: [],
  priceRange: [0, 300],
  minRating: 0,
  sortBy: "featured",
};

export function FilterPanel({ filters, onChange, onClear, maxPrice = 300 }: FilterPanelProps) {
  const hasActiveFilters =
    filters.categories.length > 0 ||
    filters.priceRange[0] > 0 ||
    filters.priceRange[1] < maxPrice ||
    filters.minRating > 0;

  return (
    <aside aria-label="Product filters" className="space-y-6">
      {/* Sort */}
      <div className="space-y-2">
        <Label htmlFor="sort-select" className="text-sm font-semibold text-foreground">
          Sort by
        </Label>
        <Select
          value={filters.sortBy}
          onValueChange={(v) => onChange({ ...filters, sortBy: v })}
        >
          <SelectTrigger id="sort-select" className="w-full">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="featured">Featured</SelectItem>
            <SelectItem value="price-asc">Price: Low to High</SelectItem>
            <SelectItem value="price-desc">Price: High to Low</SelectItem>
            <SelectItem value="rating">Highest Rated</SelectItem>
            <SelectItem value="name">Name A–Z</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Categories — using fieldset/legend for accessible grouping */}
      <fieldset className="space-y-3">
        <legend className="text-sm font-semibold text-foreground">Category</legend>
        {categories.map((cat) => (
          <div key={cat} className="flex items-center gap-2">
            <Checkbox
              id={`cat-${cat}`}
              checked={filters.categories.includes(cat)}
              onCheckedChange={(checked) => {
                const next = checked
                  ? [...filters.categories, cat]
                  : filters.categories.filter((c) => c !== cat);
                onChange({ ...filters, categories: next });
              }}
            />
            <Label htmlFor={`cat-${cat}`} className="text-sm cursor-pointer">
              {cat}
            </Label>
          </div>
        ))}
      </fieldset>

      {/* Price Range */}
      <fieldset className="space-y-3">
        <legend className="text-sm font-semibold text-foreground">
          Price Range
        </legend>
        <div className="px-1">
          <Slider
            min={0}
            max={maxPrice}
            step={5}
            value={filters.priceRange}
            onValueChange={(v) => onChange({ ...filters, priceRange: v as [number, number] })}
            aria-label="Price range filter"
          />
        </div>
        <div className="flex justify-between text-sm text-muted-foreground tabular-nums">
          <span>${filters.priceRange[0]}</span>
          <span>${filters.priceRange[1]}</span>
        </div>
      </fieldset>

      {/* Min Rating */}
      <div className="space-y-2">
        <Label htmlFor="rating-select" className="text-sm font-semibold text-foreground">
          Minimum Rating
        </Label>
        <Select
          value={String(filters.minRating)}
          onValueChange={(v) => onChange({ ...filters, minRating: Number(v) })}
        >
          <SelectTrigger id="rating-select" className="w-full">
            <SelectValue placeholder="Any rating" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="0">Any rating</SelectItem>
            <SelectItem value="3">3+ stars</SelectItem>
            <SelectItem value="4">4+ stars</SelectItem>
            <SelectItem value="4.5">4.5+ stars</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {hasActiveFilters && (
        <Button variant="ghost" onClick={onClear} className="w-full text-sm gap-1">
          <X size={14} aria-hidden="true" />
          Clear all filters
        </Button>
      )}
    </aside>
  );
}
