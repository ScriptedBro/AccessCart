/**
 * ProductCard — Reusable product display card.
 * Accessibility: Uses article element, meaningful alt text on images,
 * button with clear accessible name for Add to Cart action,
 * and proper heading hierarchy (h3 inside product listings).
 */
import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StarRating } from "@/components/StarRating";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!product.inStock) return;
    addItem(product, 1, product.sizes?.[0], product.colors?.[0]?.name);
  };

  return (
    <article className="group relative flex flex-col rounded-lg border border-border bg-card overflow-hidden transition-shadow duration-300 hover:shadow-md">
      <Link
        to={`/products/${product.slug}`}
        className="block overflow-hidden"
        aria-label={`View ${product.name} details`}
      >
        <img
          src={product.images[0]}
          alt={`${product.name} — ${product.description}`}
          loading="lazy"
          className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <Link to={`/products/${product.slug}`} className="hover:underline">
          <h3 className="text-base font-semibold leading-snug text-foreground line-clamp-2">
            {product.name}
          </h3>
        </Link>

        <StarRating rating={product.rating} reviewCount={product.reviewCount} size={14} />

        <div className="flex items-baseline gap-2 mt-auto pt-2">
          <span className="text-lg font-bold text-foreground tabular-nums">${product.price}</span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through tabular-nums">
              ${product.originalPrice}
            </span>
          )}
        </div>

        <Button
          onClick={handleAddToCart}
          disabled={!product.inStock}
          variant={product.inStock ? "default" : "secondary"}
          className="mt-2 w-full active:scale-[0.97] transition-transform"
          aria-label={product.inStock ? `Add to Cart: ${product.name}` : `Out of Stock: ${product.name}`}
        >
          <ShoppingCart size={16} aria-hidden="true" />
          {product.inStock ? "Add to Cart" : "Out of Stock"}
        </Button>
      </div>
    </article>
  );
}
