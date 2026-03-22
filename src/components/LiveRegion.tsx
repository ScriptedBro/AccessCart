/**
 * LiveRegion — Accessibility: An aria-live="polite" region that announces
 * status updates (like "item added to cart") to screen readers without
 * interrupting the current task. Visually hidden but available to AT.
 */
import { useCart } from "@/context/CartContext";
import { useEffect } from "react";

export function LiveRegion() {
  const { liveMessage, clearLiveMessage } = useCart();

  // Clear the live message after it's been announced
  useEffect(() => {
    if (liveMessage) {
      const timer = setTimeout(clearLiveMessage, 3000);
      return () => clearTimeout(timer);
    }
  }, [liveMessage, clearLiveMessage]);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className="sr-only"
    >
      {liveMessage}
    </div>
  );
}
