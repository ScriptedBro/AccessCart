/**
 * ProductDetail Page — Full product view with image gallery, options, and add-to-cart.
 * Accessibility: h1 for product name, fieldset/legend for size/color selectors,
 * labeled quantity input, keyboard-navigable image gallery, stock status announced.
 */
import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ShoppingCart, ChevronLeft, Check, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { StarRating } from "@/components/StarRating";
import { useCart } from "@/context/CartContext";
import { getProductBySlug } from "@/data/products";

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug || "");
  const { addItem } = useCart();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(undefined);
  const [selectedColor, setSelectedColor] = useState<string | undefined>(undefined);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-foreground">Product not found</h1>
        <p className="text-muted-foreground mt-2">The product you're looking for doesn't exist.</p>
        <Button asChild variant="outline" className="mt-6 active:scale-[0.97]">
          <Link to="/products">Back to products</Link>
        </Button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem(product, quantity, selectedSize, selectedColor);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumb nav */}
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex items-center gap-2 text-sm text-muted-foreground">
          <li>
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link to="/products" className="hover:text-foreground transition-colors">Products</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-foreground font-medium truncate">
            {product.name}
          </li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Image Gallery — keyboard navigable */}
        <div className="space-y-3">
          <div className="relative aspect-square rounded-lg overflow-hidden bg-muted">
            <img
              src={product.images[selectedImage]}
              alt={`${product.name} — image ${selectedImage + 1} of ${product.images.length}`}
              className="w-full h-full object-cover"
            />
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-2" role="group" aria-label="Product image gallery">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`w-16 h-16 sm:w-20 sm:h-20 rounded-md overflow-hidden border-2 transition-colors active:scale-95 ${
                    i === selectedImage ? "border-primary" : "border-transparent hover:border-border"
                  }`}
                  aria-label={`View image ${i + 1}`}
                  aria-current={i === selectedImage ? "true" : undefined}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" loading="lazy" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col gap-6">
          <div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
            >
              <ChevronLeft size={16} aria-hidden="true" />
              Back to products
            </Link>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight leading-tight">
              {product.name}
            </h1>
            <div className="mt-3">
              <StarRating rating={product.rating} reviewCount={product.reviewCount} />
            </div>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold text-foreground tabular-nums">${product.price}</span>
            {product.originalPrice && (
              <span className="text-lg text-muted-foreground line-through tabular-nums">
                ${product.originalPrice}
              </span>
            )}
          </div>

          {/* Stock status — announced by screen readers */}
          <div role="status">
            {product.inStock ? (
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
                <Check size={16} className="text-[hsl(var(--success))]" aria-hidden="true" />
                In Stock ({product.stockCount} available)
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-destructive">
                <AlertCircle size={16} aria-hidden="true" />
                Out of Stock
              </span>
            )}
          </div>

          <p className="text-muted-foreground leading-relaxed">{product.longDescription}</p>

          {/* Size selector — using fieldset/legend for proper grouping */}
          {product.sizes && (
            <fieldset className="space-y-2">
              <legend className="text-sm font-semibold text-foreground">Size</legend>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`h-10 min-w-[2.5rem] px-3 rounded-md border text-sm font-medium transition-colors active:scale-95 ${
                      selectedSize === size
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background hover:border-foreground/30"
                    }`}
                    aria-pressed={selectedSize === size}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          {/* Color selector */}
          {product.colors && (
            <fieldset className="space-y-2">
              <legend className="text-sm font-semibold text-foreground">Color</legend>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className={`flex items-center gap-2 h-10 px-3 rounded-md border text-sm font-medium transition-colors active:scale-95 ${
                      selectedColor === color.name
                        ? "border-primary bg-accent"
                        : "border-border hover:border-foreground/30"
                    }`}
                    aria-pressed={selectedColor === color.name}
                  >
                    <span
                      className="w-4 h-4 rounded-full border border-border"
                      style={{ backgroundColor: color.value }}
                      aria-hidden="true"
                    />
                    {color.name}
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          {/* Quantity */}
          <div className="space-y-2">
            <Label htmlFor="quantity" className="text-sm font-semibold">
              Quantity
            </Label>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                className="h-10 w-10 active:scale-95"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                aria-label="Decrease quantity"
                disabled={quantity <= 1}
              >
                −
              </Button>
              <input
                id="quantity"
                type="number"
                min={1}
                max={product.stockCount}
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Math.min(product.stockCount, Number(e.target.value) || 1)))}
                className="w-16 h-10 text-center border border-input rounded-md bg-background text-sm font-medium tabular-nums"
                aria-label="Product quantity"
              />
              <Button
                variant="outline"
                size="icon"
                className="h-10 w-10 active:scale-95"
                onClick={() => setQuantity(Math.min(product.stockCount, quantity + 1))}
                aria-label="Increase quantity"
                disabled={quantity >= product.stockCount}
              >
                +
              </Button>
            </div>
          </div>

          {/* Add to cart */}
          <Button
            size="lg"
            disabled={!product.inStock}
            onClick={handleAddToCart}
            className="w-full sm:w-auto active:scale-[0.97] transition-transform"
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingCart size={18} aria-hidden="true" />
            Add to Cart — ${(product.price * quantity).toFixed(2)}
          </Button>
        </div>
      </div>
    </div>
  );
}
