# toolkart Project Instructions

This project was generated with `@vendure/create`.

## Workspace Layout

- Vendure backend: `apps/server`
- Next.js storefront: `apps/storefront`
- Start both apps: `npm run dev`
- Start only the server: `npm run dev:server`
- Start only the storefront: `npm run dev:storefront`
- Backend custom code belongs in `apps/server/src/plugins`
- Backend runtime configuration is in `apps/server/src/vendure-config.ts`
- Backend static assets and email templates live in `apps/server/static`

## Vendure Development

- Prefer implementing custom functionality as a Vendure plugin.
- Use `npx vendure add` to scaffold plugins, entities, services, API extensions, and job queues.
- Read environment variables in `vendure-config.ts` and pass values into plugins through `Plugin.init()` options.
- Create job queues in `onModuleInit()` or `onApplicationBootstrap()`, then reuse the queue when adding jobs.
- Pass `RequestContext` to Vendure services and `TransactionalConnection` methods when it is available.
- Do not commit `.env` values or generated runtime data.
- Do not use `dbConnectionOptions.synchronize: true` for production data.

## Commands

- Start development: `npm run dev`
- Build: `npm run build`

## Quality Checks

- Run `npm run build` after changing backend code.
- Run targeted tests for the package or feature you changed.

## ToolKart Project Rules

- Read `README.md` and `docs/architecture.md` first. The source design is `docs/design/ToolKart System Design.pdf`.
- Follow the roadmap in `docs/roadmap.md`; build one step at a time.
- Modular monolith: one Vendure plugin per new backend feature in `apps/server/src/plugins/<feature>/`. Thin resolvers, rules in services, no module reads another module's tables.
- Never write a custom Order/Product model, a controller per action, or a factory with only one implementation.
- The storefront sends IDs and quantities only; always display totals returned by Vendure.
- Storefront work is mobile-first (`docs/mobile-first.md`) and SEO-aware (`docs/seo.md`).
- Record important decisions as a new ADR in `docs/adr/` and log each working day in `docs/devlog/YYYY-MM-DD.md`.
- Build product and category URLs only with `productPath()` / `collectionPath()` from `apps/storefront/src/config/routes.ts` (`/p/<slug>`, `/c/<slug>`, no `/en` prefix; ADR 0003).
- Prices are INR and GST-inclusive; every variant needs the right GST tax category (ADR 0004). A fresh database is set up with `npm run seed -w server`.
