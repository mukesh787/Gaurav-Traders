# ADR 0005: Catalog fields

- **Status:** Accepted
- **Date:** 2026-12-09
- **Related:** system design sections 4, 15 and 16; [catalog-fields.md](../catalog-fields.md)

## Context

Step 2 needs product data that Vendure doesn't have out of the box: SEO text, HSN code,
MRP, and the details Indian e-commerce listings must show (country of origin, manufacturer /
importer, net quantity). The design says to use Vendure products, variants, facets and
**custom fields**, not a separate catalog database.

## Decision

A `CatalogPlugin` (`apps/server/src/plugins/catalog/`) adds custom fields to Vendure's own
`Product` and `ProductVariant`. No new tables.

**Product** (shared by all variants; shown on the product page):

| Field | Type | Notes |
|---|---|---|
| `metaTitle` | translatable text | Max 70 characters; falls back to product name |
| `metaDescription` | translatable long text | Max 170 characters; falls back to description |
| `countryOfOrigin` | text | Legal listing detail |
| `manufacturer` | long text | Name and address, legal listing detail |
| `importer` | long text | Imported goods only |
| `warranty` | translatable text | e.g. "1 year manufacturer warranty" |
| `inTheBox` | translatable long text | One item per line |
| `compatibility` | translatable long text | Optional |
| `safetyNotes` | translatable long text | Optional |

**Variant** (the exact item bought; can differ between e.g. 600W and 750W):

| Field | Type | Notes |
|---|---|---|
| `hsnCode` | text | Must be 4, 6 or 8 digits; decides the GST category |
| `mrp` | money (paise) | Shown crossed out; not negative |
| `modelNumber` | text | |
| `packQuantity` | whole number | Default 1, minimum 1 |
| `netQuantity` | text | As printed, e.g. "1 N", "500 g" |
| `weightGrams`, `lengthMm`, `widthMm`, `heightMm` | whole numbers | Packed size, for courier charges later |

In the dashboard the fields are grouped into **SEO** and **Legal & specs** tabs, with a label and
help text on each. All fields are public on the Shop API so the storefront can show them.

### Choices made

- **Brand is a facet, not a text field.** The roadmap listed "brand" among the custom fields, but the
  design also makes Brand a facet (filter). Storing it twice would let the two disagree. As a facet it
  is entered once and drives both the filter and the product page / JSON-LD brand.
- **Seller details** (business name, GSTIN, address) are the same for every product, so they are
  not product fields. They come with GST invoices in Step 9.
- **Text that customers read is translatable** (SEO, warranty, box contents, notes), so a Hindi
  version can be added later without a data migration. Codes and numbers are not.
- **All fields are optional at the database level** so products can be entered gradually. The
  launch checklist (Step 9/10) checks that every live product has HSN, MRP, origin, manufacturer
  and net quantity.
- **MRP ≥ selling price is not enforced yet.** A field check can't see the variant's price.
  Add a check when the product page is built (Step 3) or in the compliance step (Step 9).

## Consequences

- Migration `1796815272320-catalog-fields.ts` adds the columns.
- The storefront's GraphQL types are now generated from the **local** Shop API (they were generated
  from Vendure's public demo server), so custom fields and future plugin APIs are type-checked.
  Regenerate after any schema change: `cd apps/storefront && npx gql.tada generate output`
  (server must be running).
