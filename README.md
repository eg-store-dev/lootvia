# Lootvia — Bangladesh Gaming Marketplace

Lootvia is a Bangladesh-focused gaming marketplace for game top-ups, digital gift cards, PC/console products and subscriptions.

## Current storefront foundation
- Responsive dark storefront with search and category filters.
- Catalog groups for PUBG Mobile, Free Fire, Steam, Epic Games, PlayStation, Xbox, Google Play, Apple, Roblox and GTA VI.
- Shopping bag interactions in the browser.
- USD to BDT reference-rate endpoint at /api/fx using a public exchange-rate feed.
- Indicative display calculation: USD amount × (reference BDT rate + ৳2). This is not a payment quote.
- A dedicated feature branch keeps main untouched until review.

## Commercial and operational rules
- Target market: Bangladesh.
- Delivery model: automated and manual, with partner/affiliate routing where direct supply is unavailable.
- Partnership strategy: direct dealership, wholesale/API and affiliate relationships.
- Admin must manage suppliers, integrations, catalog, orders, pricing, payment verification, refunds and delivery.
- Never advertise instant delivery unless a verified supplier and delivery workflow are connected.
- GTA VI and other unavailable products must be marked upcoming/unavailable until an authorized source confirms availability.

## Not yet production-enabled
This branch is a storefront foundation, not a completed production commerce system. Real authentication, persistent cart, D1-backed catalog/orders, admin authorization, payment verification, supplier APIs, automatic delivery, refunds, notifications, compliance and deployment secrets still need implementation and testing. Do not collect real payments or customer credentials until those systems are implemented and reviewed.

## Stack
- Next.js 15 / React 19 / TypeScript
- Cloudflare Workers via OpenNext
- Cloudflare D1 (binding: DB)

## Next implementation phases
1. D1 schema and migrations for catalog, users, orders, payments, suppliers, delivery jobs, audit log and settings.
2. Secure authentication and role-based admin access.
3. Persistent cart, checkout and order lifecycle.
4. Bangladesh payment integrations and manual payment verification.
5. Supplier/provider integration hub with manual fallback.
6. Automated delivery, reconciliation, refunds and notifications.
7. Tests, security review, Cloudflare deployment and live operational checks.
