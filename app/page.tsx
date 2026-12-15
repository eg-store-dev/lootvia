"use client";

import { useEffect, useMemo, useState } from "react";
import { products, categories, type Product } from "@/lib/products";

type CartLine = { product: Product; quantity: number };

const categoryIcons: Record<string, string> = {
  all: "✦", mobile: "◈", pc: "▣", console: "◉", gift: "▤", subscription: "✧",
};

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [rate, setRate] = useState<number | null>(null);
  const [rateStatus, setRateStatus] = useState("Updating exchange rate");

  useEffect(() => {
    fetch("/api/fx")
      .then((r) => r.ok ? r.json() : Promise.reject())
      .then((data) => {
        if (typeof data.bdt === "number") {
          setRate(data.bdt);
          setRateStatus("Live USD/BDT reference rate");
        } else setRateStatus("Exchange rate temporarily unavailable");
      })
      .catch(() => setRateStatus("Exchange rate temporarily unavailable"));
  }, []);

  const visibleProducts = useMemo(() => products.filter((p) => {
    const matchesCategory = activeCategory === "all" || p.category === activeCategory;
    const q = search.trim().toLowerCase();
    const matchesSearch = !q || (p.name + " " + p.description + " " + p.platform).toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  }), [activeCategory, search]);

  const addToCart = (product: Product) => {
    setCart((current) => {
      const found = current.find((line) => line.product.id === product.id);
      return found
        ? current.map((line) => line.product.id === product.id ? { ...line, quantity: line.quantity + 1 } : line)
        : [...current, { product, quantity: 1 }];
    });
  };

  const cartCount = cart.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = cart.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
  const money = (usd: number) => rate ? "৳" + Math.round(usd * rate * 1.03).toLocaleString("en-BD") : "$" + usd.toFixed(2);

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="/" aria-label="Lootvia home"><span className="brand-mark">L</span>lootvia<span className="brand-dot">.</span></a>
        <div className="search-wrap"><span>⌕</span><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search games, gift cards and top-ups..." aria-label="Search products" /></div>
        <nav className="header-actions">
          <a className="nav-link" href="#how-it-works">How it works</a>
          <button className="cart-button" onClick={() => setCartOpen(!cartOpen)} aria-expanded={cartOpen}>Bag <span>{cartCount}</span></button>
          <a className="sign-in" href="/account">Sign in <span>↗</span></a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-glow glow-one" /><div className="hero-glow glow-two" />
        <div className="hero-copy">
          <div className="live-pill"><i /> YOUR NEXT LEVEL STARTS HERE</div>
          <h1>Power up your<br /><em>play.</em> Own the moment.</h1>
          <p>Game credits, gift cards and digital codes. Your gaming essentials, all in one place — made for Bangladesh.</p>
          <div className="hero-actions"><a className="primary-cta" href="#catalog">Explore store <span>↗</span></a><a className="text-cta" href="#how-it-works">How Lootvia works <span>→</span></a></div>
          <div className="hero-trust"><span>✦ Secure checkout</span><span>✦ Local payment options</span><span>✦ Digital delivery</span></div>
        </div>
        <div className="hero-art" aria-label="Gaming marketplace artwork">
          <div className="art-orbit orbit-a" /><div className="art-orbit orbit-b" />
          <div className="art-core"><span className="core-symbol">L</span><span className="core-caption">LEVEL UP<br />YOUR GAME</span></div>
          <div className="float-card float-card-top"><span className="float-icon purple">◈</span><span><b>Instant top-ups</b><small>Game credits & points</small></span></div>
          <div className="float-card float-card-bottom"><span className="float-icon lime">↗</span><span><b>Made for gamers</b><small>Bangladesh-first store</small></span></div>
          <div className="art-spark spark-a">✳</div><div className="art-spark spark-b">✦</div>
        </div>
      </section>

      <section className="ticker"><div><span>BUILT FOR THE NEXT PLAY</span><b>✳</b><span>TOP-UPS</span><b>✳</b><span>GIFT CARDS</span><b>✳</b><span>GAME CREDITS</span><b>✳</b><span>BUILT FOR THE NEXT PLAY</span></div></section>

      <section className="catalog-section" id="catalog">
        <div className="section-heading"><div><span className="eyebrow">THE LOOTVIA STORE</span><h2>Find your next <em>power-up.</em></h2><p>Browse gaming essentials across your favourite platforms.</p></div><div className="rate-chip"><span className="rate-dot" />{rate ? rateStatus + " · ৳" + rate.toFixed(2) : rateStatus}</div></div>
        <div className="category-row" role="tablist" aria-label="Product categories">
          {categories.map((cat) => <button key={cat.id} role="tab" aria-selected={activeCategory === cat.id} className={activeCategory === cat.id ? "category active" : "category"} onClick={() => setActiveCategory(cat.id)}><span>{categoryIcons[cat.id]}</span>{cat.label}</button>)}
        </div>
        <div className="product-grid">
          {visibleProducts.map((p) => <article className="product-card" key={p.id}>
            <div className={"product-art art-" + p.art}><span className="product-platform">{p.platform}</span><span className="product-glyph">{p.glyph}</span><span className="product-art-name">{p.artLabel}</span><span className="art-shine" /></div>
            <div className="product-info"><div className="product-meta"><span>{p.type}</span>{p.badge && <b>{p.badge}</b>}</div><h3>{p.name}</h3><p>{p.description}</p><div className="product-bottom"><div><small>STARTING FROM</small><strong>{money(p.price)}</strong></div><button aria-label={"Add " + p.name + " to bag"} onClick={() => addToCart(p)}>＋</button></div></div>
          </article>)}
        </div>
        {visibleProducts.length === 0 && <div className="empty-state"><span>⌕</span><h3>No matches found</h3><p>Try another search or choose a different category.</p><button onClick={() => { setSearch(""); setActiveCategory("all"); }}>Clear filters</button></div>}
      </section>

      <section className="platform-section"><div><span className="eyebrow">ONE STORE. MANY WORLDS.</span><h2>Your platforms.<br /><em>Your way to play.</em></h2><p>From mobile battle arenas to console and PC libraries, find your gaming essentials in one destination.</p></div><div className="platform-grid"><div><b>01</b><strong>Mobile</strong><small>PUBG Mobile · Free Fire</small></div><div><b>02</b><strong>PC & Steam</strong><small>Steam · Epic Games</small></div><div><b>03</b><strong>Console</strong><small>PlayStation · Xbox</small></div><div><b>04</b><strong>Digital cards</strong><small>Google Play · Apple · Roblox</small></div></div></section>

      <section className="steps-section" id="how-it-works"><div className="steps-title"><span className="eyebrow">SIMPLE BY DESIGN</span><h2>Three steps.<br /><em>Back in the game.</em></h2></div><div className="steps-grid"><div><span>01</span><h3>Choose your item</h3><p>Find a game top-up, gift card or digital product.</p></div><div><span>02</span><h3>Place your order</h3><p>Share the required details and pay with supported local methods.</p></div><div><span>03</span><h3>Receive your order</h3><p>Track order progress and receive digital delivery details.</p></div></div></section>

      <footer className="footer"><a className="brand" href="/"><span className="brand-mark">L</span>lootvia<span className="brand-dot">.</span></a><p>Level up your play. Built for Bangladesh.</p><div><a href="/support">Support</a><a href="/terms">Terms</a><a href="/privacy">Privacy</a><a href="/admin">Admin</a></div><small>© {new Date().getFullYear()} Lootvia. All rights reserved.</small></footer>

      {cartOpen && <div className="cart-backdrop" onClick={() => setCartOpen(false)}><aside className="cart-drawer" onClick={(e) => e.stopPropagation()}><div className="drawer-head"><div><span className="eyebrow">YOUR SELECTION</span><h2>Your bag ({cartCount})</h2></div><button onClick={() => setCartOpen(false)} aria-label="Close bag">×</button></div>{cart.length === 0 ? <div className="empty-cart"><span>⌑</span><h3>Your bag is waiting</h3><p>Add a game or top-up to get started.</p></div> : <><div className="cart-lines">{cart.map((line) => <div className="cart-line" key={line.product.id}><div className={"mini-art art-" + line.product.art}>{line.product.glyph}</div><div className="grow"><b>{line.product.name}</b><small>Qty {line.quantity}</small></div><strong>{money(line.product.price * line.quantity)}</strong><button onClick={() => setCart((items) => items.filter((x) => x.product.id !== line.product.id))} aria-label={"Remove " + line.product.name}>×</button></div>)}</div><div className="cart-total"><span>Estimated total</span><strong>{money(subtotal)}</strong><small>Final amount is confirmed at checkout using the available exchange rate and payment fees.</small><a href="/checkout" className="primary-cta">Continue to checkout ↗</a></div></>}</aside></div>}
    </main>
  );
}
