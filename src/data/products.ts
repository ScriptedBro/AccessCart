export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  longDescription: string;
  price: number;
  originalPrice?: number;
  category: string;
  images: string[];
  rating: number;
  reviewCount: number;
  inStock: boolean;
  stockCount: number;
  sizes?: string[];
  colors?: { name: string; value: string }[];
  featured?: boolean;
  tags: string[];
}

export const categories = [
  "Bags",
  "Clothing",
  "Accessories",
  "Footwear",
] as const;

export type Category = (typeof categories)[number];

export const products: Product[] = [
  {
    id: "p-001",
    name: "Canvas Weekender Bag",
    slug: "canvas-weekender-bag",
    description: "Durable waxed canvas weekender with leather handles and brass hardware.",
    longDescription: "Crafted from heavyweight waxed canvas with full-grain leather handles and solid brass hardware, this weekender is built for years of weekend getaways. The roomy interior fits a weekend's worth of clothing, while the zippered pocket keeps your essentials secure. A padded shoulder strap makes carrying effortless.",
    price: 148,
    originalPrice: 185,
    category: "Bags",
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=600&fit=crop",
    ],
    rating: 4.7,
    reviewCount: 134,
    inStock: true,
    stockCount: 23,
    colors: [
      { name: "Olive", value: "hsl(82, 30%, 35%)" },
      { name: "Tan", value: "hsl(33, 40%, 55%)" },
    ],
    featured: true,
    tags: ["bestseller", "travel"],
  },
  {
    id: "p-002",
    name: "Merino Wool Crew Sweater",
    slug: "merino-wool-crew-sweater",
    description: "Ultra-soft 100% merino wool crew neck in a relaxed fit.",
    longDescription: "This crew neck sweater is knitted from superfine 18.5-micron merino wool that's soft enough to wear against skin. The relaxed fit drapes naturally without looking oversized. Ribbed cuffs and hem keep their shape wash after wash. Temperature-regulating and odor-resistant — perfect for layering or wearing solo.",
    price: 89,
    category: "Clothing",
    images: [
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1434389677669-e08b4cda3c76?w=600&h=600&fit=crop",
    ],
    rating: 4.5,
    reviewCount: 87,
    inStock: true,
    stockCount: 45,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Charcoal", value: "hsl(0, 0%, 28%)" },
      { name: "Oatmeal", value: "hsl(35, 30%, 80%)" },
      { name: "Forest", value: "hsl(150, 25%, 30%)" },
    ],
    featured: true,
    tags: ["new"],
  },
  {
    id: "p-003",
    name: "Leather Crossbody Satchel",
    slug: "leather-crossbody-satchel",
    description: "Full-grain vegetable-tanned leather satchel that develops a beautiful patina.",
    longDescription: "Hand-stitched from premium vegetable-tanned leather sourced from a family-run Italian tannery. The structured silhouette holds its shape while remaining supple. Inside, a slip pocket and pen loop keep your day organized. The adjustable crossbody strap lets you find the perfect carry height.",
    price: 218,
    category: "Bags",
    images: [
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=600&h=600&fit=crop",
    ],
    rating: 4.9,
    reviewCount: 62,
    inStock: true,
    stockCount: 8,
    colors: [
      { name: "Cognac", value: "hsl(25, 60%, 40%)" },
      { name: "Black", value: "hsl(0, 0%, 12%)" },
    ],
    featured: true,
    tags: ["handmade"],
  },
  {
    id: "p-004",
    name: "Organic Cotton Tee",
    slug: "organic-cotton-tee",
    description: "Heavyweight 220gsm organic cotton t-shirt with a boxy, modern cut.",
    longDescription: "Cut from 220gsm GOTS-certified organic cotton jersey that feels substantial without being stiff. The boxy silhouette sits between relaxed and structured. Reinforced seams, ribbed neckband that won't stretch out, and pre-washed so it won't shrink. Available in muted, earthy tones that pair with everything.",
    price: 38,
    category: "Clothing",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&h=600&fit=crop",
    ],
    rating: 4.3,
    reviewCount: 213,
    inStock: true,
    stockCount: 120,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "White", value: "hsl(0, 0%, 96%)" },
      { name: "Slate", value: "hsl(210, 10%, 40%)" },
      { name: "Sage", value: "hsl(140, 15%, 55%)" },
    ],
    tags: ["organic", "basics"],
  },
  {
    id: "p-005",
    name: "Polarized Sunglasses",
    slug: "polarized-sunglasses",
    description: "Acetate frames with polarized CR-39 lenses and spring hinges.",
    longDescription: "These sunglasses combine Italian Mazzucchelli acetate with optically correct polarized CR-39 lenses that block 99.9% UV. Spring hinges adapt to any head shape, while stainless steel core wire adds durability. The keyhole bridge sits comfortably without pinching. Comes with a hard case and microfiber pouch.",
    price: 126,
    originalPrice: 160,
    category: "Accessories",
    images: [
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&h=600&fit=crop",
    ],
    rating: 4.6,
    reviewCount: 98,
    inStock: true,
    stockCount: 34,
    colors: [
      { name: "Tortoise", value: "hsl(30, 45%, 35%)" },
      { name: "Black", value: "hsl(0, 0%, 10%)" },
      { name: "Clear", value: "hsl(0, 0%, 85%)" },
    ],
    featured: true,
    tags: ["bestseller"],
  },
  {
    id: "p-006",
    name: "Recycled Nylon Backpack",
    slug: "recycled-nylon-backpack",
    description: "Lightweight 25L backpack made from recycled nylon with a padded laptop sleeve.",
    longDescription: "Built from REPREVE recycled nylon — each pack diverts roughly 15 plastic bottles from the ocean. The 25L main compartment fits a full day's gear, while the padded sleeve protects laptops up to 15 inches. External water bottle pockets, a hidden security pocket, and a luggage pass-through make this a versatile daily carry.",
    price: 92,
    category: "Bags",
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=600&h=600&fit=crop",
    ],
    rating: 4.4,
    reviewCount: 156,
    inStock: true,
    stockCount: 67,
    colors: [
      { name: "Midnight", value: "hsl(220, 25%, 18%)" },
      { name: "Fern", value: "hsl(140, 30%, 32%)" },
    ],
    tags: ["sustainable"],
  },
  {
    id: "p-007",
    name: "Linen Blend Trousers",
    slug: "linen-blend-trousers",
    description: "Relaxed-fit linen-cotton trousers with an elastic waistband and drawstring.",
    longDescription: "A 55/45 linen-cotton blend gives these trousers breathability without excessive wrinkling. The relaxed fit features a comfortable elastic waistband with an internal drawstring for fit adjustment. Two slash pockets and one rear welt pocket provide practical storage. Cropped length sits clean above the ankle.",
    price: 72,
    category: "Clothing",
    images: [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=600&fit=crop",
    ],
    rating: 4.2,
    reviewCount: 74,
    inStock: true,
    stockCount: 38,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Sand", value: "hsl(38, 35%, 72%)" },
      { name: "Navy", value: "hsl(220, 40%, 22%)" },
    ],
    tags: ["summer"],
  },
  {
    id: "p-008",
    name: "Leather Card Wallet",
    slug: "leather-card-wallet",
    description: "Slim card wallet in full-grain leather with four card slots and a center cash divider.",
    longDescription: "Designed for minimalists — this slim wallet holds up to 8 cards across four slots plus a center divider for folded bills. Made from the same full-grain Italian leather as our satchel, it develops a rich patina over time. Edge-painted and saddle-stitched by hand for a refined finish that lasts.",
    price: 54,
    category: "Accessories",
    images: [
      "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1606503153255-59d8b8b82176?w=600&h=600&fit=crop",
    ],
    rating: 4.8,
    reviewCount: 201,
    inStock: true,
    stockCount: 92,
    colors: [
      { name: "Whiskey", value: "hsl(28, 55%, 42%)" },
      { name: "Black", value: "hsl(0, 0%, 10%)" },
    ],
    tags: ["gift", "bestseller"],
  },
  {
    id: "p-009",
    name: "Trail Runner Sneakers",
    slug: "trail-runner-sneakers",
    description: "Cushioned trail sneakers with Vibram outsoles and a breathable mesh upper.",
    longDescription: "Engineered for mixed terrain, these trail runners feature a Vibram Megagrip outsole that bites on wet rock and loose gravel. The engineered mesh upper keeps feet cool while a TPU heel counter locks your foot in place. A responsive EVA midsole absorbs impact mile after mile. Gusseted tongue keeps debris out.",
    price: 134,
    originalPrice: 165,
    category: "Footwear",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&h=600&fit=crop",
    ],
    rating: 4.6,
    reviewCount: 112,
    inStock: true,
    stockCount: 29,
    sizes: ["7", "8", "9", "10", "11", "12"],
    colors: [
      { name: "Storm Grey", value: "hsl(210, 12%, 50%)" },
      { name: "Ember", value: "hsl(15, 65%, 48%)" },
    ],
    featured: true,
    tags: ["outdoor"],
  },
  {
    id: "p-010",
    name: "Ceramic Pour-Over Set",
    slug: "ceramic-pour-over-set",
    description: "Handmade ceramic dripper and carafe set for the perfect pour-over coffee.",
    longDescription: "Each piece is thrown on a potter's wheel and glazed by hand in a small studio. The dripper features precision drainage ridges that promote even extraction, while the double-wall carafe keeps your brew warm longer. The set includes a stainless steel filter that eliminates the need for paper filters. A slow morning ritual, beautifully made.",
    price: 68,
    category: "Accessories",
    images: [
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefda?w=600&h=600&fit=crop",
    ],
    rating: 4.9,
    reviewCount: 47,
    inStock: true,
    stockCount: 12,
    colors: [
      { name: "Ivory", value: "hsl(40, 30%, 90%)" },
      { name: "Charcoal", value: "hsl(0, 0%, 25%)" },
    ],
    tags: ["handmade", "gift"],
  },
  {
    id: "p-011",
    name: "Wool Blend Overcoat",
    slug: "wool-blend-overcoat",
    description: "Tailored wool-cashmere overcoat with a clean, minimal silhouette.",
    longDescription: "A 90/10 wool-cashmere blend gives this overcoat its luxurious hand feel and warmth without excessive bulk. The clean, unstructured shoulders create a modern drape, while the single-breasted front with concealed buttons keeps the look minimal. Fully lined in cupro, with internal pockets and a back vent for movement.",
    price: 295,
    category: "Clothing",
    images: [
      "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=600&h=600&fit=crop",
    ],
    rating: 4.7,
    reviewCount: 38,
    inStock: true,
    stockCount: 5,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Camel", value: "hsl(30, 40%, 55%)" },
      { name: "Charcoal", value: "hsl(0, 0%, 28%)" },
    ],
    tags: ["premium"],
  },
  {
    id: "p-012",
    name: "Everyday Canvas Sneakers",
    slug: "everyday-canvas-sneakers",
    description: "Low-profile canvas sneakers with a vulcanized rubber sole and OrthoLite insole.",
    longDescription: "Built on a vulcanized rubber sole for flexibility and ground feel, these canvas sneakers are made for all-day wear. The organic cotton canvas upper softens over time, and the OrthoLite insole provides long-lasting cushioning. Metal eyelets, cotton laces, and a reinforced toe cap add durability without weight.",
    price: 64,
    category: "Footwear",
    images: [
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600&h=600&fit=crop",
    ],
    rating: 4.4,
    reviewCount: 189,
    inStock: false,
    stockCount: 0,
    sizes: ["7", "8", "9", "10", "11", "12"],
    colors: [
      { name: "Off-White", value: "hsl(40, 20%, 92%)" },
      { name: "Navy", value: "hsl(220, 40%, 20%)" },
    ],
    tags: ["basics"],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}
