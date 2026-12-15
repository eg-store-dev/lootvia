# Lootvia

Marketplace for games, game tokens and in-game currency.

Built with Next.js (App Router) and TypeScript.

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Structure

```
app/            Pages and layout (App Router)
app/components/ Client components (featured showcase)
lib/            Shared data and helpers
db/             D1 schema and seed SQL
```

Design: dark glass storefront (sidebar, featured showcase, special offers, quick top up).

## Roadmap

- [ ] Product pages (games, tokens, currency)
- [ ] Search and category filters
- [ ] User accounts and order history
- [ ] Checkout with local payment methods
- [ ] Admin panel for listings and orders
- [ ] Trusted-supplier verification for game keys

## Notes

- Do not use publisher or platform names/logos in branding.
- Source game keys only from authorized suppliers.

## Deploy on Cloudflare (Workers + OpenNext)

1. Create a D1 database named `lootvia-db` in the Cloudflare dashboard.
2. Put its ID in `wrangler.jsonc` (`database_id`).
3. Run `db/schema.sql`, then `db/seed.sql`, in the D1 console.
4. Connect this GitHub repo in Cloudflare (Workers & Pages -> Create -> Import a repository).
   - Build command: `npx opennextjs-cloudflare build`
   - Deploy command: `npx opennextjs-cloudflare deploy`
5. Local preview of the Cloudflare build: `npm run preview`.

Note: the Workers Free plan limits a Worker to 3 MB (compressed). Upgrade to Workers Paid if the build grows past it.
