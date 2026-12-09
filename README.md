# ToolKart

An India-first online hardware store: about 50 products, one mobile-first website for
phones and laptops, pincode delivery checks, UPI / card / net banking / COD payments,
and a staff dashboard for products, stock and orders.

Built with [Vendure](https://docs.vendure.io) (NestJS + GraphQL) and a
[Next.js](https://nextjs.org/docs) storefront, in TypeScript.

> "ToolKart", product names and prices are placeholders until the real catalog is entered.

## Quick start

```bash
npm install        # first time only
npm run dev        # starts server, worker, dashboard and storefront
```

| Service | URL |
|---|---|
| Storefront | http://localhost:3001 |
| Dashboard | http://localhost:3000/dashboard (superadmin / superadmin, local only) |
| Shop API | http://localhost:3000/shop-api |
| Admin API | http://localhost:3000/admin-api |
| Dev mailbox | http://localhost:3000/mailbox |

Full setup, including first-time steps and troubleshooting: [docs/setup.md](docs/setup.md).

## Repository layout

```
apps/
  server/       Vendure backend: APIs, dashboard, worker, custom plugins
  storefront/   Next.js website (the View layer)
docs/
  design/       ToolKart System Design.pdf (the source design)
  adr/          Architecture decision records
  devlog/       What was done each day
  *.md          Topic guides (architecture, SEO, mobile-first, Figma, roadmap)
```

## Documentation

| Doc | What it covers |
|---|---|
| [System design (PDF)](docs/design/ToolKart%20System%20Design.pdf) | The full design: HLD, LLD, flows, screens, roadmap |
| [Architecture](docs/architecture.md) | How the design maps onto this codebase |
| [Setup](docs/setup.md) | Install, run, reset, troubleshoot |
| [Roadmap](docs/roadmap.md) | The 10 build steps and their status |
| [Mobile-first rules](docs/mobile-first.md) | Layout, touch, forms and test devices |
| [SEO](docs/seo.md) | URL rules, metadata, structured data, launch checklist |
| [Figma screens](docs/figma.md) | The 8 prototype screens and what each calls |
| [Product fields](docs/catalog-fields.md) | What to fill in for each product and where to find it |
| [Decisions (ADRs)](docs/adr/) | Why things are the way they are |
| [Dev log](docs/devlog/) | Day-by-day progress |

## Working rules (short version)

- Extend Vendure with plugins; never edit core or keep a second catalog/order table.
- The browser sends only IDs and quantities. Price, tax, stock and order state come from Vendure.
- Every new backend feature is a plugin in `apps/server/src/plugins/<feature>/`;
  resolvers stay thin, rules live in services.
- Never commit `.env` files or the local database.
- Record important decisions as a new ADR, and add a devlog entry for each working day.
