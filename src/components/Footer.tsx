/**
 * Footer — Semantic <footer> with useful links and accessibility statement.
 * Uses semantic HTML for navigation groups.
 */
import { Link } from "react-router-dom";

const footerLinks = [
  {
    heading: "Shop",
    links: [
      { label: "All Products", to: "/products" },
      { label: "Bags", to: "/products?category=Bags" },
      { label: "Clothing", to: "/products?category=Clothing" },
      { label: "Accessories", to: "/products?category=Accessories" },
      { label: "Footwear", to: "/products?category=Footwear" },
    ],
  },
  {
    heading: "Account",
    links: [
      { label: "Login", to: "/auth" },
      { label: "Cart", to: "/cart" },
      { label: "Checkout", to: "/checkout" },
    ],
  },
  {
    heading: "Info",
    links: [
      { label: "Accessibility Statement", to: "#accessibility" },
      { label: "Privacy Policy", to: "#privacy" },
      { label: "Terms of Service", to: "#terms" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-card mt-auto" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2 text-lg font-bold text-foreground">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-primary text-primary-foreground text-xs font-bold" aria-hidden="true">
                AC
              </span>
              AccessCart
            </Link>
            <p className="mt-3 text-sm text-muted-foreground max-w-xs">
              An accessibility-first e-commerce showcase built with modern frontend engineering, inclusive UX, and production-ready quality.
            </p>
          </div>

          {footerLinks.map((group) => (
            <nav key={group.heading} aria-label={`${group.heading} links`}>
              <h2 className="text-sm font-semibold text-foreground mb-3">{group.heading}</h2>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            © 2026 AccessCart. Built as a portfolio project.
          </p>
          <p className="text-xs text-muted-foreground">
            Designed with accessibility and inclusion in mind.
          </p>
        </div>
      </div>
    </footer>
  );
}
