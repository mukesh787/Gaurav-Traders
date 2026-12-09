# Setup

## Requirements

| Tool | Version | Notes |
|---|---|---|
| Node.js | 22, 24 or 26 | Developed on 22.23 |
| npm | 10+ | Comes with Node |
| Git | any | Remote uses SSH: `git@github.com:mukesh787/Gaurav-Traders.git` |
| Docker | optional for now | Needed later for local PostgreSQL ([ADR 0002](adr/0002-sqlite-for-local-dev.md)) |

Suggested VS Code extensions: ESLint, Prettier, GraphQL, Docker, Tailwind CSS IntelliSense.

## First time on a new machine

```bash
git clone git@github.com:mukesh787/Gaurav-Traders.git toolkart
cd toolkart
npm install
```

Then create the two env files, which are not in Git. Each has a committed template:

```bash
cp apps/server/.env.example apps/server/.env
cp apps/storefront/.env.example apps/storefront/.env.local
```

| File | Variables |
|---|---|
| `apps/server/.env` | `APP_ENV=dev`, `VENDURE_SERVER_PORT=3000`, `COOKIE_SECRET` (long random string), `SUPERADMIN_USERNAME`, `SUPERADMIN_PASSWORD`, `CORS_ORIGINS` (empty in dev) |
| `apps/storefront/.env.local` | `VENDURE_SHOP_API_URL` (http://localhost:3000/shop-api), `VENDURE_CHANNEL_TOKEN`, `NEXT_PUBLIC_SITE_URL` (http://localhost:3001), `REVALIDATION_SECRET` |

The SQLite database (`apps/server/vendure.sqlite`) is not in Git either. Create it with the
India setup (INR, GST-inclusive prices, India zone, GST tax categories):

```bash
npm run seed -w server
```

The database starts empty: no products, categories or facets. See [ADR 0004](adr/0004-currency-and-tax.md).

## Run

```bash
npm run dev              # everything
npm run dev:server       # only Vendure (server + worker + dashboard)
npm run dev:storefront   # only Next.js
```

The first start takes about 30 seconds while the dashboard builds.

## Build

```bash
npm run build
```

## Reset the local database

Stop the servers, delete `apps/server/vendure.sqlite`, run `npm run seed -w server`, and
start again. All products and orders entered locally are lost. The seed refuses to run on a
database that is already set up, so it can't create duplicates.

## Troubleshooting

| Problem | Fix |
|---|---|
| `EADDRINUSE :3000` or `:3001` | Another dev server is still running: `lsof -i :3000`, then stop it |
| Storefront shows no products | Check the server is up: open http://localhost:3000/shop-api |
| Price shown differs from the price entered | Check the channel has "prices include tax" on, and the variant has the right GST category |
| Seed says "already set up" | Expected on an existing database. Delete `vendure.sqlite` first to start fresh |
| Storefront types don't know a new field or query | Server running, then `cd apps/storefront && npx gql.tada generate output` |
| `Host key verification failed` on push | Run `ssh -T git@github.com` once and accept GitHub's key |

## Security reminders

- `superadmin / superadmin` is for local use only. Change it before anything goes online.
- Never put the Admin API, admin credentials or secret keys in storefront code.
