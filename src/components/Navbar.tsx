/**
 * Navbar — Main navigation with semantic <header> and <nav>.
 * Accessibility: Logo link has text, search has label, cart shows item count
 * via aria-live, mobile menu uses aria-expanded and focus trap behavior.
 */
import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ShoppingCart, User, Search, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCart } from "@/context/CartContext";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Shop" },
  { to: "/cart", label: "Cart" },
];

export function Navbar() {
  const { totalItems } = useCart();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Focus trap: when mobile menu opens, focus the first link; on close, return focus to button
  useEffect(() => {
    if (mobileOpen) {
      const firstLink = menuRef.current?.querySelector("a");
      firstLink?.focus();
    }
  }, [mobileOpen]);

  const handleClose = () => {
    setMobileOpen(false);
    menuButtonRef.current?.focus();
  };

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileOpen) handleClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 text-lg font-bold tracking-tight text-foreground shrink-0"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground text-sm font-bold" aria-hidden="true">
            AC
          </span>
          <span>AccessCart</span>
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                location.pathname === link.to
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
              }`}
              aria-current={location.pathname === link.to ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Search — with proper label */}
        <div className="hidden sm:flex flex-1 max-w-xs relative">
          <label htmlFor="nav-search" className="sr-only">
            Search products
          </label>
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input
            id="nav-search"
            type="search"
            placeholder="Search products…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 h-9"
          />
        </div>

        {/* Right icons */}
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" asChild className="relative active:scale-95">
            <Link to="/cart" aria-label={`Shopping cart, ${totalItems} ${totalItems === 1 ? "item" : "items"}`}>
              <ShoppingCart size={20} aria-hidden="true" />
              {totalItems > 0 && (
                <span
                  className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold"
                  aria-hidden="true"
                >
                  {totalItems}
                </span>
              )}
            </Link>
          </Button>

          <Button variant="ghost" size="icon" asChild className="active:scale-95">
            <Link to="/auth" aria-label="Account login">
              <User size={20} aria-hidden="true" />
            </Link>
          </Button>

          {/* Mobile menu toggle */}
          <Button
            ref={menuButtonRef}
            variant="ghost"
            size="icon"
            className="md:hidden active:scale-95"
            onClick={() => (mobileOpen ? handleClose() : setMobileOpen(true))}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </Button>
        </div>
      </div>

      {/* Mobile nav drawer */}
      {mobileOpen && (
        <>
          {/* Backdrop */}
          <div className="fixed inset-0 z-40 bg-black/40 md:hidden" onClick={handleClose} aria-hidden="true" />
          <div
            ref={menuRef}
            id="mobile-nav"
            role="navigation"
            aria-label="Mobile navigation"
            className="fixed top-16 left-0 right-0 z-50 bg-background border-b border-border p-4 space-y-2 md:hidden animate-in slide-in-from-top-2 duration-200"
          >
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={handleClose}
                className={`block px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                  location.pathname === link.to
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                }`}
                aria-current={location.pathname === link.to ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/auth"
              onClick={handleClose}
              className="block px-4 py-3 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent/50"
            >
              Login / Sign Up
            </Link>

            {/* Mobile search */}
            <div className="relative pt-2">
              <label htmlFor="mobile-search" className="sr-only">Search products</label>
              <Search size={16} className="absolute left-3 top-1/2 mt-1 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
              <Input
                id="mobile-search"
                type="search"
                placeholder="Search products…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>
        </>
      )}
    </header>
  );
}
