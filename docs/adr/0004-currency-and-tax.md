# ADR 0004: Currency, GST and a fresh database

- **Status:** Accepted
- **Date:** 2026-12-09
- **Related:** system design sections 4 and 16, roadmap Steps 2 and 9

## Context

The scaffold seeded a demo shop: 54 products, USD, a Europe default tax zone, and prices
stored *without* tax. A product entered at 2,500 showed as 3,000 (2,500 + 20% EU tax), in USD.

## Decision

| Setting | Demo | ToolKart |
|---|---|---|
| Currency | USD | **INR** (only currency) |
| Prices include tax | No | **Yes**: the entered price is what the customer pays |
| Default tax and shipping zone | Europe | **India** (zone contains India only) |
| Tax categories | Standard / Reduced / Zero | **GST 18%, 12%, 5%, 28%, 0%**: each variant goes in the category for its HSN code |
| Demo data | 54 products, collections, facets | **None**: started from a fresh, empty database |

Starting fresh was simpler than editing the demo shop, which would have left behind zones,
categories and USD prices. Nothing real had been entered.

The setup is a committed, repeatable seed script rather than manual dashboard clicks:

- `apps/server/src/seed/india-initial-data.ts`: zone, GST rates, placeholder shipping and payment
- `apps/server/src/seed/seed.ts`: runs migrations, populates, sets the channel to INR and tax-inclusive
- Run with `npm run seed -w server` on an empty database. It refuses to run if zones already exist.

### How a price works now

Enter **₹2,500** for a GST 18% product. The customer sees **₹2,500**. Vendure works out the
tax inside it: 2,500 × 18 / 118 = **₹381.36**, net ₹2,118.64. Checked on 2026-12-09 through the
Shop API and on the product page.

## Not decided here

- **Invoice tax split (Step 9).** The price is the same everywhere. Only the invoice differs:
  CGST + SGST within the seller's state, IGST across states. The invoice plugin will do that split.
- **Real shipping charges (Step 5)** and the **payment gateway (Step 6)**. The seed creates
  "Standard delivery" at ₹0 and a dev-only test payment method so checkout can be tested.

## To verify with an accountant

- **GST rate slabs.** The GST rate structure was revised from 22 September 2025, moving most
  goods to 5% and 18% (with a 40% rate for a few goods). The 12% and 28% categories may no longer
  apply to any ToolKart product. Keep them only if the accountant confirms a use, and check the
  rate for every HSN code before launch. Change the list in `india-initial-data.ts`, or edit the
  categories in the dashboard on an existing database.

## Consequences

- Staff enter GST-inclusive prices, matching the MRP-style prices customers expect.
- Every product variant must be given the right GST tax category when it is entered.
- A new environment (another laptop, staging, production) gets the identical setup from the seed.
