# Build roadmap

From the [system design](design/ToolKart%20System%20Design.pdf), section 17. Update the
**Status** column as each step finishes, and add a line to the day's [devlog](devlog/).

| # | Step | Done when | Status |
|---|---|---|---|
| 1 | Scaffold | Vendure + Next.js run locally; test product appears and goes into cart; Git commit; ADR 0001 | **Done** 2026-12-09 |
| 2 | Catalog data | Custom fields (brand, warranty, HSN, origin, MRP, metaTitle, metaDescription); URL slug rules; facets; 50 products entered | Not started |
| 3 | Category and product pages | Screens 1–3 match Figma, built mobile-first ([mobile-first.md](mobile-first.md)); metadata, canonical URLs, JSON-LD, sitemap, robots ([seo.md](seo.md)) | Not started |
| 4 | Cart | `orderApi`; screen 4; errors shown; totals from Vendure; **OrderRulesPlugin (max 10 per item)** | Not started |
| 5 | Checkout | Address and delivery screens 5–6; shipping methods configured | Not started |
| 6 | Payment | Gateway handler in test mode; screen 7; failure path tested | Not started |
| 7 | Confirmation and emails | Screen 8; worker sends emails | Not started |
| 8 | Delivery plugin | Pincode check with zones; shown on product page | Not started |
| 9 | India compliance | GST invoices, policies, legal product fields | Not started |
| 10 | Launch | Real-phone testing (360 px, Chrome and Safari), speed, SEO checklist, Search Console, security, backups, real payments, password changed | Not started |

## Step 2: what to do first

1. **Decide the URL shape** (`/p/` + `/c/` vs. the scaffold's `/en/product/`), see
   [seo.md](seo.md#open-decision-url-shape). Record it as ADR 0003.
2. **Set up the India channel:** currency INR, prices include tax, an India zone with GST
   tax rates (e.g. 18% for most power tools; confirm per HSN code with an accountant).
   Today the demo channel uses USD and adds 20% European tax.
3. **Remove the 54 demo products** and the Step 1 test drill, then add custom fields and
   enter the real catalog.

## Open decisions

- URL shape for products and categories (blocks Step 2).
- Payment gateway (Razorpay, Cashfree, PayU, …): needed by Step 6.
- Courier and SMS providers: needed by Step 8.
- Real brand name, domain, products and prices (designs use placeholders).
- Switch local dev to PostgreSQL ([ADR 0002](adr/0002-sqlite-for-local-dev.md)): before Step 8.
