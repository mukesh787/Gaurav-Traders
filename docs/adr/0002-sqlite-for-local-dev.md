# ADR 0002: SQLite for local development until Docker is installed

- **Status:** Accepted (temporary)
- **Date:** 2026-12-09

## Context

The design (ADR 0001) uses PostgreSQL. The local scaffold tool (`@vendure/create`)
starts PostgreSQL through Docker. Docker is not installed on the development laptop
(Linux, Node 22), so the PostgreSQL option cannot run there yet.

## Decision

Scaffold and develop locally with **SQLite** (`--db sqlite`). Production stays on
PostgreSQL.

## Consequences

- Step 1 (scaffold) can be finished today without installing anything system-wide.
- Vendure uses TypeORM, so entities and plugins are the same on both databases.
- Risk: small differences (column types, case-sensitive search, concurrency) can hide
  bugs that only show on PostgreSQL. Switch local dev to PostgreSQL **before Step 8**
  (delivery plugin, the first custom entity + migration) at the latest.

## How to switch later

1. Install Docker (or PostgreSQL directly).
2. Start a PostgreSQL container.
3. Change `dbConnectionOptions` in `apps/server/src/vendure-config.ts` to `type: 'postgres'`
   and put the connection details in `.env`.
4. Run migrations and re-import the catalog data.
5. Mark this ADR as **Superseded**.
