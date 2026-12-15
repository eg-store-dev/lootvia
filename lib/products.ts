export type ProductCategory = "mobile" | "pc" | "console" | "gift" | "subscription";

export type Product = {
  id: string;
  name: string;
  category: ProductCategory;
  platform: string;
  type: string;
  description: string;
  price: number;
  art: string;
  artLabel: string;
  glyph: string;
  badge?: string;
  /** Optional legacy presentation color used by the older Featured component. */
  swatch?: string;
};

export const categories = [
  { id: "all", label: "All products" },
  { id: "mobile", label: "Mobile games" },
  { id: "pc", label: "PC & Steam" },
  { id: "console", label: "Console" },
  { id: "gift", label: "Gift cards" },
  { id: "subscription", label: "Subscriptions" },
] as const;

export const products: Product[] = [
  { id: "pubg-mobile", name: "PUBG Mobile", category: "mobile", platform: "PUBG MOBILE", type: "Game top-up", description: "UC top-ups for your battleground account.", price: 2.99, art: "pubg", artLabel: "UNKNOWN BATTLEGROUNDS", glyph: "◈", badge: "POPULAR", swatch: "#8061bd" },
  { id: "free-fire", name: "Free Fire", category: "mobile", platform: "FREE FIRE", type: "Game top-up", description: "Diamonds for characters, bundles and more.", price: 1.99, art: "fire", artLabel: "BATTLE IN STYLE", glyph: "✦", badge: "POPULAR", swatch: "#d65b36" },
  { id: "steam-wallet", name: "Steam Wallet", category: "pc", platform: "STEAM", type: "Digital gift card", description: "Add funds to your Steam Wallet.", price: 5, art: "steam", artLabel: "YOUR NEXT GAME", glyph: "◉", swatch: "#416b91" },
  { id: "epic-games", name: "Epic Games", category: "pc", platform: "EPIC GAMES", type: "Digital gift card", description: "Digital value for your PC game library.", price: 10, art: "epic", artLabel: "PLAY MORE", glyph: "✧", swatch: "#5b5b68" },
  { id: "playstation", name: "PlayStation Store", category: "console", platform: "PLAYSTATION", type: "Digital gift card", description: "Top up your PlayStation Store wallet.", price: 10, art: "playstation", artLabel: "PLAY WITHOUT LIMITS", glyph: "△", swatch: "#315fa5" },
  { id: "xbox", name: "Xbox Gift Card", category: "console", platform: "XBOX", type: "Digital gift card", description: "Add balance to your Xbox account.", price: 10, art: "xbox", artLabel: "POWER YOUR PLAY", glyph: "X", swatch: "#3f8b56" },
  { id: "google-play", name: "Google Play", category: "gift", platform: "GOOGLE PLAY", type: "Digital gift card", description: "Apps, games and digital content.", price: 5, art: "google", artLabel: "MORE TO EXPLORE", glyph: "▷", swatch: "#428c82" },
  { id: "apple-gift", name: "Apple Gift Card", category: "gift", platform: "APPLE", type: "Digital gift card", description: "For apps, games, subscriptions and more.", price: 10, art: "apple", artLabel: "A WORLD OF APPS", glyph: "●", swatch: "#777780" },
  { id: "roblox", name: "Roblox", category: "gift", platform: "ROBLOX", type: "Digital gift card", description: "Robux and Roblox digital value.", price: 10, art: "roblox", artLabel: "IMAGINE. CREATE. PLAY.", glyph: "◇", swatch: "#62626b" },
  { id: "gta-vi", name: "GTA VI", category: "console", platform: "ROCKSTAR GAMES", type: "Upcoming game", description: "Follow availability for supported platforms and editions.", price: 69.99, art: "gta", artLabel: "THE NEXT CHAPTER", glyph: "VI", badge: "UPCOMING", swatch: "#b66d56" },
  { id: "game-pass", name: "Game subscriptions", category: "subscription", platform: "MULTI-PLATFORM", type: "Subscription", description: "Discover available gaming memberships.", price: 9.99, art: "pass", artLabel: "PLAY MORE OFTEN", glyph: "✳", swatch: "#5b8b78" },
];

/** Legacy display helper retained so existing components keep type-checking. */
export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(price);
}

/** Catalog items currently have no struck-through sale price. */
export function discountPercent(_product: Product): number | null {
  return null;
}
