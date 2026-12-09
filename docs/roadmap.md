# Build roadmap

From the [system design](design/ToolKart%20System%20Design.pdf), section 17. Update the
**Status** column as each step finishes, and add a line to the day's [devlog](devlog/).

| # | Step | Done when | Status |
|---|---|---|---|
| 1 | Scaffold | Vendure + Next.js run locally; test product appears and goes into cart; Git commit; ADR 0001 | **Done** 2026-12-09 |
| 2 | Catalog data | Custom fields (brand, warranty, HSN, origin, MRP, metaTitle, metaDescription); URL slug rules; facets; 50 products entered | **In progress** |
| 3 | Category and product pages | Screens 1–3 match Figma, built mobile-first ([mobile-first.md](mobile-first.md)); metadata, canonical URLs, JSON-LD, sitemap, robots ([seo.md](seo.md)) | Not started |
| 4 | Cart | `orderApi`; screen 4; errors shown; totals from Vendure; **OrderRulesPlugin (max 10 per item)** | Not started |
| 5 | Checkout | Address and delivery screens 5–6; shipping methods configured | Not started |
| 6 | Payment | Gateway handler in test mode; screen 7; failure path tested | Not started |
| 7 | Confirmation and emails | Screen 8; worker sends emails | Not started |
| 8 | Delivery plugin | Pincode check with zones; shown on product page | Not started |
| 9 | India compliance | GST invoices, policies, legal product fields | Not started |
| 10 | Launch | Real-phone testing (360 px, Chrome and Safari), speed, SEO checklist, Search Console, security, backups, real payments, password changed | Not started |

## Step 2 checklist

- [x] URL shape decided and built: `/p/<slug>`, `/c/<slug>`, no `/en` ([ADR 0003](adr/0003-urls.md))
- [x] Fresh database with the India channel: INR, prices include GST, India zone,
      GST 18 / 12 / 5 / 28 / 0% categories, via `npm run seed -w server` ([ADR 0004](adr/0004-currency-and-tax.md))
- [x] Price check: ₹2,500 entered shows ₹2,500 at `/p/...`, with ₹381.36 GST inside
- [ ] Confirm GST slabs and the rate per HSN code with an accountant (12% / 28% may be obsolete)
- [x] Product fields: SEO title/description, warranty, origin, manufacturer, importer, box contents,
      HSN, MRP, model, pack/net quantity, weight, size ([ADR 0005](adr/0005-catalog-fields.md),
      [field guide](catalog-fields.md)). Brand is a facet; seller details come in Step 9
- [ ] Get from shop owner, one at a time: (1) product list + selling price, (2) supplier bills, (3) rough stock
- [ ] Categories (collections) and facets (brand, voltage, …)
- [ ] Enter the 50 real products; delete the placeholder Bosch drill

## Open decisions

- Payment gateway (Razorpay, Cashfree, PayU, …): needed by Step 6.
- Courier and SMS providers: needed by Step 8.
- Real brand name, domain, products and prices (designs use placeholders).
- Switch local dev to PostgreSQL ([ADR 0002](adr/0002-sqlite-for-local-dev.md)): before Step 8.
