/**
 * CartItemRow — Displays a single cart item with quantity controls and remove.
 * Accessibility: All buttons have clear accessible names describing the action
 * and the product they affect. Quantity input has an associated label.
 */
import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart, type CartItem } from "@/context/CartContext";

interface CartItemRowProps {
  item: CartItem;
}

export function CartItemRow({ item }: CartItemRowProps) {
  const { updateQuantity, removeItem } = useCart();
  const { product, quantity, selectedSize, selectedColor } = item;

  return (
    <div className="flex gap-4 py-4 border-b border-border last:border-0">
      <img
        src={product.images[0]}
        alt={product.name}
        className="w-20 h-20 sm:w-24 sm:h-24 rounded-md object-cover flex-shrink-0"
        loading="lazy"
      />

      <div className="flex flex-1 flex-col gap-1 min-w-0">
        <h3 className="text-sm font-semibold text-foreground truncate">{product.name}</h3>
        {(selectedSize || selectedColor) && (
          <p className="text-xs text-muted-foreground">
            {selectedSize && `Size: ${selectedSize}`}
            {selectedSize && selectedColor && " · "}
            {selectedColor && `Color: ${selectedColor}`}
          </p>
        )}
        <p className="text-sm font-bold text-foreground tabular-nums mt-auto">
          ${(product.price * quantity).toFixed(2)}
        </p>
      </div>

      <div className="flex flex-col items-end justify-between">
        {/* Quantity controls */}
        <div className="flex items-center gap-1" role="group" aria-label={`Quantity for ${product.name}`}>
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 active:scale-95"
            onClick={() => updateQuantity(product.id, quantity - 1)}
            aria-label={`Decrease quantity of ${product.name}`}
          >
            <Minus size={14} aria-hidden="true" />
          </Button>
          <span className="w-8 text-center text-sm font-medium tabular-nums" aria-live="polite">
            {quantity}
          </span>
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 active:scale-95"
            onClick={() => updateQuantity(product.id, quantity + 1)}
            aria-label={`Increase quantity of ${product.name}`}
          >
            <Plus size={14} aria-hidden="true" />
          </Button>
        </div>

        <Button
          variant="ghost"
          size="sm"
          className="text-destructive hover:text-destructive h-8 px-2 active:scale-95"
          onClick={() => removeItem(product.id)}
          aria-label={`Remove ${product.name} from cart`}
        >
          <Trash2 size={14} aria-hidden="true" />
          <span className="text-xs ml-1">Remove</span>
        </Button>
      </div>
    </div>
  );
}
