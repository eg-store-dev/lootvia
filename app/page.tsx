import Featured from "./components/Featured";
import {
  products,
  categoryLabels,
  discountPercent,
  formatPrice,
} from "@/lib/products";

const sideLinks = ["Games", "Gems", "Gold", "Tokens", "Special offers"];

const topUps = [
  { name: "Gems", from: "from $2.99", color: "#7C6CFF" },
  { name: "Gold", from: "from $4.49", color: "#FFC447" },
  { name: "Tokens", from: "from $5.10", color: "#3DDC97" },
];

export default function Home() {
  const featured = products.filter((p) => p.featured);
  const offers = products.filter((p) => discountPercent(p) !== null).slice(0, 4);

  return (
    <>
      <header className="topbar glass-bar">
        <a className="logo" href="/">
          Lootvia
        </a>
        <input
          type="search"
          className="search"
          placeholder="Search games, gems, gold, tokens"
          aria-label="Search"
        />
        <nav className="top-links" aria-label="Account">
          <a href="#">Wishlist</a>
          <a href="#">Cart (0)</a>
          <button type="button" className="btn-violet">
            Sign in
          </button>
        </nav>
      </header>

      <div className="shell">
        <aside className="sidebar glass-bar">
          <nav aria-label="Store">
            <a href="#" className="side-active">
              Discover
            </a>
            {sideLinks.map((l) => (
              <a key={l} href="#">
                {l}
              </a>
            ))}
            <hr />
            <a href="#">My orders</a>
            <a href="#">Support</a>
          </nav>
        </aside>

        <main className="content">
          <Featured items={featured} />

          <section aria-labelledby="offers">
            <h2 id="offers">Special offers</h2>
            <ul className="cards">
              {offers.map((p) => (
                <li key={p.id} className="card glass">
                  <div
                    className="card-art"
                    style={{
                      background: `linear-gradient(135deg, ${p.swatch}, #2B2078)`,
                    }}
                  />
                  <div className="card-body">
                    <strong>{p.name}</strong>
                    <small className="muted">{categoryLabels[p.category]}</small>
                    <div className="price-row">
                      <span className="badge">-{discountPercent(p)}%</span>
                      <s className="muted">{formatPrice(p.oldPrice!)}</s>
                      <b>{formatPrice(p.price)}</b>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="topup">
            <h2 id="topup">Quick top up</h2>
            <ul className="topups">
              {topUps.map((t) => (
                <li key={t.name} className="topup glass">
                  <span className="swatch" style={{ background: t.color }} />
                  <span className="grow">
                    <strong>{t.name}</strong>
                    <small className="muted">{t.from}</small>
                  </span>
                  <button type="button" className="btn-glass">
                    Top up
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </main>
      </div>
    </>
  );
}
