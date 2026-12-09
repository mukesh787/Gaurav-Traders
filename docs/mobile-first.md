# Mobile-first design

From the [system design](design/ToolKart%20System%20Design.pdf), section 14.

**Decision:** ToolKart is a mobile-first, responsive website that opens in any phone
browser. It is designed for 360–390 px wide phones first, then widened for tablets and
desktop. No native app at launch (see [ADR 0001](adr/0001-stack.md)).

**Why:** most Indian shoppers browse and pay on Android phones over mobile data.

## Rules

| Area | Rule |
|---|---|
| Layout | Base styles are for phones; Tailwind `sm` / `md` / `lg` only widen. One column on phones, 2–4 product columns on larger screens |
| Touch | Tap targets at least 44–48 px high with space between; no hover-only menus or actions |
| Thumb reach | Add to cart, Checkout and Pay sit in a sticky bottom bar on phones |
| Text | Body text at least 16 px; form inputs 16 px so iPhones don't zoom; good contrast in sunlight |
| Forms | Correct keyboards: `numeric` for pincode, `tel` for mobile, `email` for email; autocomplete for name and address; pincode fills city and state |
| Payments | UPI first on phones (GPay, PhonePe, Paytm); then cards, net banking, COD |
| Images | `next/image` with `sizes` so phones download small images; lazy load below the fold |
| Speed | Fast first load on 4G and a mid-range Android phone; small JavaScript on product and category pages |
| Navigation | Search and cart always in the top bar; breadcrumbs and back button on every inner page |
| Viewport | No horizontal scrolling at 360 px |

## Example classes

```tsx
// Product grid: 2 columns on phones, 3 on tablets, 4 on desktop
<div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">

// Sticky action bar on phones, normal button on desktop
<div className="fixed inset-x-0 bottom-0 border-t bg-white p-4 md:static md:border-0 md:p-0">
  <button className="h-12 w-full rounded-lg bg-orange-600 text-base font-semibold text-white">
    Add to cart
  </button>
</div>

// Pincode input with numeric keyboard
<input inputMode="numeric" pattern="[0-9]{6}" maxLength={6} autoComplete="postal-code"
       className="h-12 w-full text-base" />
```

## Devices to test

| Device | Width | Browsers |
|---|---|---|
| Small Android phone | 360 px | Chrome, Samsung Internet |
| Common phone / iPhone | 390–414 px | Chrome, Safari |
| Tablet | 768 px | Chrome, Safari |
| Laptop / desktop | 1280 px+ | Chrome, Edge, Safari, Firefox |

Test every page at 360 px during Steps 3–7, and on real phones before launch (Step 10).
The Figma screens are the phone layout (390 × 844); desktop versions are built from the
same components. Google indexes the mobile version, so the phone page must have the same
content as desktop ([seo.md](seo.md)).
