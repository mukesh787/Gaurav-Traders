# Architecture

A summary of the [system design](design/ToolKart%20System%20Design.pdf) (sections 1–11),
mapped onto the real folders created by `@vendure/create` (Vendure 3.8.2).

## The big picture

The storefront **asks**, Vendure **decides**, the database **remembers**, and the worker
does **background jobs**.

```
Customer  → Next.js storefront → Shop API  ┐
Staff     → Vendure Dashboard  → Admin API ┼→ Vendure server → Database (source of truth)
Worker    ← job queue (emails, search index)                     ↑
External  : payment gateway, courier, SMS (behind adapters)  ────┘
```

- **Headless:** the website only talks to Vendure through the GraphQL **Shop API**.
- **Modular monolith:** one server app; each new feature is a separate Vendure plugin.
- **MVC per feature:** View = Next.js component, Controller = GraphQL resolver,
  Model = service (rules) + entity (data).
- **Mobile-first:** designed for 360–390 px phones first ([mobile-first.md](mobile-first.md)).

## Backend: `apps/server`

```
apps/server/
  src/
    vendure-config.ts     All configuration: DB, plugins, payments, shipping, tax
    index.ts              Starts the API server
    index-worker.ts       Starts the background worker
    migrations/           Database migrations (generated, committed)
    plugins/              OUR CODE: one folder per feature
      catalog/            Product and variant custom fields (SEO, legal, HSN, MRP, size)
    seed/                 India setup for a fresh database: INR, GST rates, India zone (ADR 0004)
  static/email/templates  Email templates (order confirmation etc.)
```

### Modules

| Module | Built in / ours | Status |
|---|---|---|
| Catalog (products, variants, facets, stock) | Vendure + our plugin `plugins/catalog` | Custom fields done ([ADR 0005](adr/0005-catalog-fields.md)) |
| Orders (cart, checkout, order states) | Vendure | Available |
| Order rules: max 10 per item (`OrderInterceptor`) | Our plugin `plugins/order-rules` | Step 4 |
| Payments: Indian gateway `PaymentMethodHandler` | Our plugin `plugins/payments` | Step 6 (gateway not chosen) |
| Delivery: pincode zones, `deliveryEstimate` query | Our plugin `plugins/delivery` | Step 8 |
| Tax and invoices: GST zones, invoice PDF | Seed + plugin `plugins/invoices` | India zone and GST categories done ([ADR 0004](adr/0004-currency-and-tax.md)); invoices Step 9 |

### Module rules

1. Each module owns its tables; no module queries another module's tables.
2. Use another module only through its exported service.
3. No circular dependencies.
4. Resolvers stay thin; rules live in services.
5. Don't rebuild what Vendure already has.

### Plugins configured by the scaffold

`GraphiqlPlugin`, `AssetServerPlugin` (images at `/assets`), `DefaultSchedulerPlugin`,
`DefaultJobQueuePlugin` (jobs stored in the database), `DefaultSearchPlugin` (indexes
stock status), `EmailPlugin` (dev mailbox at `/mailbox`), `DashboardPlugin` (`/dashboard`).
Payments use `dummyPaymentHandler` until a real gateway is added.

## Storefront: `apps/storefront`

The Vendure Next.js starter is already organised by feature, as the design asks:

```
apps/storefront/src/
  app/[locale]/           Routes: p/ (product), c/ (category), cart/, checkout/, account/, search/ …
                          [locale] is hidden for English ('as-needed'), so URLs are /p/<slug>
  app/api/revalidate/     Endpoint to refresh cached pages when products change
  features/<feature>/     products, collections, cart, checkout, search, account, orders,
                          pricing, currency, authentication; each has components/ routes/ messages/
  platform/vendure/       GraphQL client for the Shop API (session token, channel)
  platform/i18n/          Translations
  site/                   Home page, navbar, providers
  components/ui/          Shared UI building blocks
```

### Design names vs. scaffold names

The design says: "If the scaffold uses different folder names, keep its names and apply the
same feature grouping." So:

| Design | Scaffold | Notes |
|---|---|---|
| `lib/shop-client.ts` | `platform/vendure/api.ts`, `graphql.ts` | Same job: Shop API transport + session |
| `features/catalog/` | `features/products/`, `features/collections/` | |
| `features/cart/api/order.api.ts` | `features/cart/` | Check what exists before adding `orderApi` in Step 4 |
| `features/delivery/` | does not exist yet | Added in Step 8 |
| `lib/seo.ts`, `lib/structured-data.ts` | does not exist yet | Added in Step 3 |
| Routes `/p/[slug]`, `/c/[slug]` | `app/[locale]/p/[slug]`, `app/[locale]/c/[slug]` | Renamed to match the design ([ADR 0003](adr/0003-urls.md)); English has no `/en` prefix |
| (no equivalent) | `config/routes.ts` | `productPath()`, `collectionPath()`, `localizedPath()`: the only place public URLs are built |

### View-layer rules

| Layer | Example | Must not |
|---|---|---|
| Route / page | product page | contain business rules |
| Facade | `getProductPage(slug)` | talk to the database |
| Adapter | Vendure → our types | be called from every card |
| Feature API | `orderApi`, `deliveryApi` | send prices to the server |
| Components | ProductCard, CartLine | calculate final totals |
| Client | Shop API transport | hold the Admin API key |

## Single source of truth

Vendure's data is the truth. Everything else (Next.js page cache, search index, browser
cart state) is a copy for speed. Always show the totals Vendure returns, refetch after each
change, and show the returned error. If staff change a price, a page open in a browser may
still show the old price, but Vendure charges the new one when the item is added.

## Request flow example: add to cart

1. Customer taps **Add to cart** (variant ID and quantity only, no price).
2. Storefront calls `addItemToOrder` on the Shop API.
3. Vendure finds or creates the session's active order.
4. Order interceptors (our max-10 rule, from Step 4) can reject it.
5. Vendure checks stock and calculates price, tax and promotions.
6. Order saved; the cart shows Vendure's totals or the error.

Checkout states: `AddingItems` → `ArrangingPayment` → `PaymentAuthorized` / `PaymentSettled`.
