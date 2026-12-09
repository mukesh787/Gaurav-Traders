# ADR 0001: Technology stack and architecture

- **Status:** Accepted
- **Date:** 2026-12-09
- **Source:** [ToolKart System Design](../design/ToolKart%20System%20Design.pdf), sections 1–3

## Context

ToolKart is an India-first online hardware store with about 50 products. It needs
one website that works on phones and laptops, a cart, delivery checks by pincode,
Indian payment methods (UPI, card, net banking, cash on delivery), and a dashboard
for staff to manage products, stock and orders.

## Decision

| Area | Choice |
|---|---|
| Commerce engine | **Vendure** (NestJS + GraphQL) |
| Website | **Next.js** storefront, one **mobile-first** responsive site (360–390 px phones first); no native app at launch, revisit only if a feature needs one |
| Connection | Headless: storefront talks to Vendure's **Shop API** (GraphQL) |
| Database | **PostgreSQL** in production (see [ADR 0002](0002-sqlite-for-local-dev.md) for local dev) |
| Language | TypeScript everywhere |
| Backend shape | **Modular monolith**: one deployable server, one Vendure plugin per new feature |
| Code organisation | MVC per feature: View = Next.js, Controller = resolver, Model = service + entity |
| Custom logic | Vendure plugins and strategies (e.g. `OrderInterceptor`), never by editing core |
| Source of truth | Vendure + database. The browser never decides price, stock or order status |

## Consequences

- Products, variants, stock, cart, orders, promotions, tax and the admin dashboard come
  from Vendure; we only write what is missing (order rules, delivery, payments, GST invoices).
- The storefront can be redesigned without touching business rules.
- New backend features follow the module rules: each owns its tables, talks to others
  only through exported services, no circular dependencies, thin resolvers.
- Upgrades stay easy as long as we extend Vendure instead of patching it.
