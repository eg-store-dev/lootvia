"use client";

import { useState } from "react";
import { discountPercent, formatPrice, type Product } from "@/lib/products";

export default function Featured({ items }: { items: Product[] }) {
  const [index, setIndex] = useState(0);
  const current = items[index];
  const off = discountPercent(current);

  return (
    <section className="featured" aria-label="Featured">
      <div
        className="banner"
        style={{
          background: `linear-gradient(135deg, #2B2078 0%, ${current.swatch} 70%, #FF8FA3 120%)`,
        }}
      >
        <div className="banner-info glass-strong">
          <div>
            <p className="eyebrow">Featured</p>
            <h1>{current.name}</h1>
            <p className="muted">{current.description}</p>
          </div>
          <div className="buy">
            {off !== null && <span className="badge">-{off}%</span>}
            <span className="price">{formatPrice(current.price)}</span>
            <button type="button" className="btn-gold">
              Buy now
            </button>
          </div>
        </div>
      </div>

      <ul className="strip">
        {items.map((item, i) => (
          <li key={item.id}>
            <button
              type="button"
              className={`strip-item glass${i === index ? " active" : ""}`}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              <span className="swatch" style={{ background: item.swatch }} />
              <span>
                <strong>{item.name}</strong>
                <small className="muted">{formatPrice(item.price)}</small>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
