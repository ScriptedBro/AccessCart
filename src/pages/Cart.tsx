/**
 * Cart Page — Displays cart items with quantity controls, order summary, and empty state.
 * Accessibility: Proper heading hierarchy, accessible button names, empty state with CTA.
 */
import { Link } from "react-router-dom";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CartItemRow } from "@/components/CartItemRow";
import { useCart } from "@/context/CartContext";

export default function Cart() {
  const { items, totalItems, totalPrice, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-6">
          <ShoppingBag size={28} className="text-muted-foreground" aria-hidden="true" />
        </div>
        <h1 className="text-2xl font-bold text-foreground">Your cart is empty</h1>
        <p className="text-muted-foreground mt-2 max-w-sm mx-auto">
          Looks like you haven't added anything yet. Browse our collection to find something you'll love.
        </p>
        <Button asChild size="lg" className="mt-6 active:scale-[0.97]">
          <Link to="/products">
            Start Shopping
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </Button>
      </div>
    );
  }

  const shipping = totalPrice >= 100 ? 0 : 8.95;
  const orderTotal = totalPrice + shipping;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-8">
        Shopping Cart ({totalItems} {totalItems === 1 ? "item" : "items"})
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart items */}
        <div className="lg:col-span-2">
          <div className="rounded-lg border border-border bg-card p-4 sm:p-6">
            {items.map((item) => (
              <CartItemRow key={item.product.id} item={item} />
            ))}
          </div>

          <div className="mt-4 flex justify-between">
            <Button
              variant="ghost"
              onClick={clearCart}
              className="text-sm text-muted-foreground hover:text-destructive active:scale-[0.97]"
            >
              Clear cart
            </Button>
            <Button asChild variant="outline" className="active:scale-[0.97]">
              <Link to="/products">Continue Shopping</Link>
            </Button>
          </div>
        </div>

        {/* Order summary */}
        <div className="lg:col-span-1">
          <div className="rounded-lg border border-border bg-card p-6 sticky top-24">
            <h2 className="text-lg font-semibold text-foreground mb-4">Order Summary</h2>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Subtotal</dt>
                <dd className="font-medium tabular-nums">${totalPrice.toFixed(2)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Shipping</dt>
                <dd className="font-medium tabular-nums">
                  {shipping === 0 ? (
                    <span className="text-[hsl(var(--success))]">Free</span>
                  ) : (
                    `$${shipping.toFixed(2)}`
                  )}
                </dd>
              </div>
              {shipping > 0 && (
                <p className="text-xs text-muted-foreground">
                  Free shipping on orders over $100
                </p>
              )}
              <div className="border-t border-border pt-3 flex justify-between text-base font-bold">
                <dt>Total</dt>
                <dd className="tabular-nums">${orderTotal.toFixed(2)}</dd>
              </div>
            </dl>

            <Button asChild size="lg" className="w-full mt-6 active:scale-[0.97]">
              <Link to="/checkout">
                Proceed to Checkout
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
