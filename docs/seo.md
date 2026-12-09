# SEO design

From the [system design](design/ToolKart%20System%20Design.pdf), section 15.

**Goal:** every category and product page can be found on Google, loads fast on a phone,
and shows price and stock in search results. SEO is built in from the start because URLs
and product data are hard to change later.

**When:** plan URL rules and SEO fields in **Step 2** (catalog data), build them in
**Step 3** (pages), check them in **Step 10** (launch).

## Where SEO lives

| Part | Where | Job |
|---|---|---|
| Product SEO data | Vendure product: name, slug, description, custom fields `metaTitle`, `metaDescription`, image alt text | Single source of truth for SEO text |
| `buildMetadata()` | storefront `lib/seo.ts` (shared) | One place for title, description, canonical and social tags |
| `generateMetadata()` | product and category pages | Calls `buildMetadata` with data from the adapter |
| Structured data | `lib/structured-data.ts` | JSON-LD: Product, Offer, BreadcrumbList, Organization |
| Sitemap and robots | `app/sitemap.ts`, `app/robots.ts` | List every product and category; block cart, checkout, account |
| Rendering | Server rendering with timed revalidation | Google gets full HTML; price and stock stay fresh |

## Permanent URL rules (decide before adding products)

| Page | Design URL | Rule |
|---|---|---|
| Home | `/` | |
| Category | `/c/power-tools`, `/c/power-tools/drills` | Lowercase words joined by hyphens, from the collection slug |
| Product | `/p/bosch-impact-drill-600w` | From the product slug; no IDs, prices or dates |
| Filtered list | `/c/power-tools?brand=bosch` | Canonical points to `/c/power-tools`; filter/sort combinations not indexed |
| Cart, checkout, account | `/cart`, `/checkout/*`, `/account/*` | `noindex` and blocked in robots.txt |
| Changed slug | old URL | Permanent (301) redirect to the new URL; never a broken link |

### Open decision: URL shape

The scaffolded storefront uses `/en/product/<slug>` and `/en/collection/<slug>` (with a
language prefix), not `/p/<slug>` and `/c/<slug>`. This must be settled **before real
products go live** (Step 2), because changing URLs later needs redirects for everything.
Options:

1. **Follow the design:** rename routes to `/p/` and `/c/`, and drop the `/en` prefix
   (English-only site, or the default language without a prefix).
2. **Keep the scaffold:** `/en/product/...`. Easier upgrades of the starter, longer URLs.

Recommendation: option 1, keeping Hindi or other languages possible later as a prefix on
non-default languages. Record the choice as ADR 0003.

## Every product page must have

- A unique title, e.g. "Bosch Impact Drill 600W | ToolKart" (about 50–60 characters).
- A unique meta description with the key spec and a reason to buy (about 140–160 characters).
- One H1 with the product name, and our own description, not text copied from the manufacturer.
- Specs as text: power, voltage, warranty, weight, what's in the box, compatibility.
- Price in INR and stock status visible in the HTML, matching the structured data.
- Images with descriptive alt text and correct sizes through `next/image`.
- Breadcrumbs (Home / Power tools / Drills) as links, plus related products.
- A canonical URL pointing to itself. Out-of-stock products stay live and show availability.

## Example (from the design, not yet compiled)

```ts
// lib/seo.ts
export function buildMetadata(p: { title: string; description: string; path: string; image?: string }) {
  const url = `https://www.toolkart.in${p.path}`; // placeholder domain
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: url },
    openGraph: { title: p.title, description: p.description, url, images: p.image ? [p.image] : [] },
  };
}

// product page
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = await getProductPage(slug);
  return buildMetadata({
    title: product.metaTitle ?? `${product.name} | ToolKart`,
    description: product.metaDescription ?? product.shortDescription,
    path: `/p/${slug}`,
    image: product.images[0]?.url,
  });
}
```

```json
{ "@context": "https://schema.org", "@type": "Product",
  "name": "Bosch impact drill 600W", "sku": "DRILL-BOSCH-600-1",
  "brand": { "@type": "Brand", "name": "Bosch" },
  "offers": { "@type": "Offer", "priceCurrency": "INR", "price": "2500",
              "availability": "https://schema.org/InStock",
              "url": "https://www.toolkart.in/p/bosch-impact-drill-600w" } }
```

Check the `generateMetadata` signature against the installed Next.js version in Step 3.
The scaffold already has `app/api/revalidate/`, which can refresh cached product pages
when staff change a product.

## Speed (Core Web Vitals)

- Server-render product and category pages; don't load product content only in the browser.
- `next/image` with width and height, modern formats, lazy loading below the fold.
- Fonts through `next/font`; small JavaScript on product pages; no layout shift from banners.
- Revalidate product pages on a timer or when staff change a product.
- Test on a mid-range Android phone with Lighthouse / PageSpeed Insights before launch.

## Launch checklist

- [ ] Google Search Console verified; sitemap submitted
- [ ] Google Merchant Center product feed (optional), from the same Vendure data
- [ ] Every product has a unique title, description, alt text and canonical URL
- [ ] No broken links; old URLs redirect; cart and checkout are `noindex`
- [ ] Structured data passes Google's Rich Results Test
- [ ] Category pages have a short unique introduction, not only a product grid
