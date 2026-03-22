/**
 * StarRating — Displays product rating as filled/empty stars.
 * Accessibility: Uses aria-label to convey the numeric rating,
 * and the stars are decorative (aria-hidden).
 */
import { Star } from "lucide-react";

interface StarRatingProps {
  rating: number;
  reviewCount?: number;
  size?: number;
}

export function StarRating({ rating, reviewCount, size = 16 }: StarRatingProps) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  return (
    <div className="flex items-center gap-1" aria-label={`Rated ${rating} out of 5 stars${reviewCount ? `, ${reviewCount} reviews` : ""}`}>
      <span className="flex gap-0.5" aria-hidden="true">
        {Array.from({ length: fullStars }).map((_, i) => (
          <Star key={`full-${i}`} size={size} className="fill-[hsl(var(--star))] text-[hsl(var(--star))]" />
        ))}
        {hasHalf && (
          <span className="relative" style={{ width: size, height: size }}>
            <Star size={size} className="absolute text-[hsl(var(--border))]" />
            <span className="absolute overflow-hidden" style={{ width: size / 2 }}>
              <Star size={size} className="fill-[hsl(var(--star))] text-[hsl(var(--star))]" />
            </span>
          </span>
        )}
        {Array.from({ length: emptyStars }).map((_, i) => (
          <Star key={`empty-${i}`} size={size} className="text-[hsl(var(--border))]" />
        ))}
      </span>
      {reviewCount !== undefined && (
        <span className="text-sm text-muted-foreground ml-1">({reviewCount})</span>
      )}
    </div>
  );
}
