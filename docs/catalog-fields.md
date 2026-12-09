# Product fields: what to fill in and where to find it

A guide for entering products in the dashboard (http://localhost:3000/dashboard → Products).
Design reasons are in [ADR 0005](adr/0005-catalog-fields.md).

**Where the data comes from:**
- 📦 **Box**: printed on the product or its label (photograph it)
- 🧾 **Bill**: the shop's purchase bill from the supplier
- 👤 **Owner**: only the shop owner can tell you
- ✍️ **You**: written by us

## Product (one per product family, e.g. "Bosch impact drill")

| Field | Required? | Source | Example |
|---|---|---|---|
| Name | Yes | 📦 | Bosch impact drill |
| Slug (URL) | Yes | ✍️ | `bosch-impact-drill-600w` → `/p/bosch-impact-drill-600w`. Lowercase, hyphens, **never change after launch** |
| Description | Yes | ✍️ | Our own words, not copied from the manufacturer (SEO) |
| Images | Yes | ✍️ | Photos taken in the shop, plain background; add alt text |
| Brand | Yes | 📦 | Set as the **Brand facet**, not typed into a field |
| Category | Yes | ✍️ | Collections, e.g. Power tools → Drills |
| **SEO tab:** SEO title | Recommended | ✍️ | "Bosch Impact Drill 600W \| ToolKart" (50–60 chars, max 70) |
| **SEO tab:** SEO description | Recommended | ✍️ | Key spec + reason to buy (140–160 chars, max 170) |
| **Legal & specs:** Country of origin | Yes, by law | 📦 | Malaysia |
| **Legal & specs:** Manufacturer name and address | Yes, by law | 📦 | From the label |
| **Legal & specs:** Importer name and address | If imported | 📦 | From the label |
| **Legal & specs:** Warranty | If any | 📦 | 1 year manufacturer warranty |
| **Legal & specs:** What's in the box | Recommended | 📦 | Drill / Auxiliary handle / Depth gauge (one per line) |
| **Legal & specs:** Compatibility | Optional | 📦 ✍️ | Fits 13 mm chucks |
| **Legal & specs:** Safety notes | Optional | 📦 | Wear eye protection |

## Variant (the exact item bought, e.g. "600W, 1 unit")

| Field | Required? | Source | Example |
|---|---|---|---|
| SKU | Yes | ✍️ | `DRILL-BOSCH-600-1` (BRAND-TYPE-MODEL-PACK) |
| **Price** | Yes | 👤 | ₹2,500, **including GST**: what the customer pays |
| **Tax category** | Yes | 🧾 | GST 18% (match the HSN code; confirm with accountant) |
| **Stock** | Yes | 👤 | 5 (a rough count is fine) |
| HSN code | Yes, for invoices | 🧾 | 84672100 (4, 6 or 8 digits) |
| MRP | Yes, by law | 📦 | ₹3,200 (should be ≥ price) |
| Model number | Recommended | 📦 | GSB 600 |
| Pack quantity | Yes (default 1) | 📦 | 1, or 100 for a box of screws |
| Net quantity | Yes, by law | 📦 | 1 N, 500 g, 5 m |
| Weight (grams) | For delivery | 📦 | 1900 |
| Length / width / height (mm) | For delivery | 📦 | 320 × 90 × 260 |

## What to ask the shop owner, in order

1. **Product list + selling price** (👤 the only things nobody else knows)
2. **Supplier bills** for those products (🧾 HSN code, GST rate)
3. **Rough stock count** (👤)

Everything marked 📦 comes from photographing each product's box label during a shop visit.

## Spreadsheet import (later)

Once the owner's list arrives, the data can be collected in a spreadsheet with the columns
above and imported in one go instead of typed in the dashboard.
