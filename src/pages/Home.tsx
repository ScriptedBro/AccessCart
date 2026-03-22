/**
 * Home Page — Landing page with hero, featured products, and category highlights.
 * Accessibility: Single h1, proper heading hierarchy, semantic sections,
 * meaningful link text, and decorative elements marked aria-hidden.
 */
import { Link } from "react-router-dom";
import { ArrowRight, Shield, Truck, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ProductCard";
import { getFeaturedProducts, categories } from "@/data/products";

const categoryImages: Record<string, string> = {
  Bags: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop",
  Clothing: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=400&h=300&fit=crop",
  Accessories: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=300&fit=crop",
  Footwear: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop",
};

const values = [
  { icon: Shield, title: "Built to Last", desc: "Quality materials and construction that endure." },
  { icon: Truck, title: "Free Shipping", desc: "Complimentary shipping on orders over $100." },
  { icon: Leaf, title: "Responsibly Made", desc: "Ethical sourcing and sustainable practices." },
];

export default function Home() {
  const featured = getFeaturedProducts();

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-accent/30 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground tracking-tight leading-[1.1]">
              Thoughtfully crafted goods for everyday life
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-lg leading-relaxed">
              A curated collection of bags, clothing, and accessories — designed with care, built to last, and accessible to all.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="active:scale-[0.97] transition-transform">
                <Link to="/products">
                  Shop All Products
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="active:scale-[0.97] transition-transform">
                <Link to="/products?category=Bags">Browse Bags</Link>
              </Button>
            </div>
          </div>
        </div>
        {/* Decorative background shape */}
        <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-primary/5 blur-3xl" aria-hidden="true" />
      </section>

      {/* Values */}
      <section className="py-16 border-b border-border" aria-label="Our values">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {values.map((v) => (
              <div key={v.title} className="flex gap-4 items-start">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <v.icon size={20} aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-foreground">{v.title}</h2>
                  <p className="text-sm text-muted-foreground mt-1">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 sm:py-20" aria-labelledby="featured-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 id="featured-heading" className="text-2xl sm:text-3xl font-bold text-foreground">
                Featured Products
              </h2>
              <p className="text-muted-foreground mt-1">Hand-picked favorites from our collection.</p>
            </div>
            <Button asChild variant="ghost" className="hidden sm:inline-flex active:scale-[0.97]">
              <Link to="/products">
                View all
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.slice(0, 6).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Button asChild variant="outline" className="active:scale-[0.97]">
              <Link to="/products">View all products</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Category Highlights */}
      <section className="py-16 sm:py-20 bg-accent/20" aria-labelledby="categories-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="categories-heading" className="text-2xl sm:text-3xl font-bold text-foreground mb-8">
            Shop by Category
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat}
                to={`/products?category=${cat}`}
                className="group relative rounded-lg overflow-hidden aspect-[4/3] block"
              >
                <img
                  src={categoryImages[cat]}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-foreground/40 transition-colors group-hover:bg-foreground/50" />
                <div className="absolute inset-0 flex items-end p-4">
                  <span className="text-white font-semibold text-lg drop-shadow-sm">
                    {cat}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
