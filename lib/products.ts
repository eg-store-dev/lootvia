export type Category = "game" | "currency" | "token";

export type Product = {
  id: string;
  name: string;
  category: Category;
  description: string;
  price: number; // USD, placeholder data
  oldPrice?: number;
  swatch: string; // placeholder color until real cover art exists
  featured?: boolean;
};

// Placeholder catalog. Replace with D1 database queries later.
export const products: Product[] = [
  {
    id: "starfall-saga",
    name: "Starfall Saga",
    category: "game",
    description: "Open-world space adventure. Instant key delivery.",
    price: 47.99,
    oldPrice: 59.99,
    swatch: "#7C6CFF",
    featured: true,
  },
  {
    id: "iron-circuit",
    name: "Iron Circuit",
    category: "game",
    description: "Co-op racing and builder. Digital key.",
    price: 29.99,
    oldPrice: 39.99,
    swatch: "#FF8FA3",
    featured: true,
  },
  {
    id: "gems-1200",
    name: "1,200 Gems",
    category: "currency",
    description: "Premium currency pack for supported mobile titles.",
    price: 9.99,
    swatch: "#3DDC97",
    featured: true,
  },
  {
    id: "arena-token-100",
    name: "Arena Token x100",
    category: "token",
    description: "Event tokens for ranked arena seasons.",
    price: 14.5,
    swatch: "#FFC447",
    featured: true,
  },
  {
    id: "gold-50k",
    name: "50,000 Gold",
    category: "currency",
    description: "In-game gold, delivered to your account.",
    price: 4.49,
    oldPrice: 4.99,
    swatch: "#FFC447",
  },
  {
    id: "guild-token-25",
    name: "Guild Token x25",
    category: "token",
    description: "Guild upgrade tokens.",
    price: 5.1,
    oldPrice: 6.0,
    swatch: "#3DDC97",
  },
  {
    id: "gem-pack-s",
    name: "Gem Pack S",
    category: "currency",
    description: "Small gem pack.",
    price: 2.99,
    oldPrice: 4.29,
    swatch: "#FF8FA3",
  },
];

export const categoryLabels: Record<Category, string> = {
  game: "Games",
  currency: "Currency",
  token: "Tokens",
};

export function formatPrice(value: number): string {
  return `$${value.toFixed(2)}`;
}

export function discountPercent(p: Product): number | null {
  if (!p.oldPrice || p.oldPrice <= p.price) return null;
  return Math.round((1 - p.price / p.oldPrice) * 100);
}
