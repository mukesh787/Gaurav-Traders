# Figma screens

- **File:** [Hardware Store - Pipeline and Clickable Demo](https://www.figma.com/design/f7MEn3XwoNDpuC9vGkZxh4)
  (needs a Figma login with access)
- **Prototype:** open the file and press Present (▶). It starts on Home.

The file is private, so this page is based on section 13 of the
[system design](design/ToolKart%20System%20Design.pdf). To add screenshots here, export
each frame from Figma as PNG into `docs/design/screens/`.

## What's in the file

1. **Pipeline and build plan**
2. **Storefront prototype:** 8 mobile screens (390 × 844) with click notes under each
3. **Components:** Button, AppBar, ProductCard, Field, OptionRow, ClickNote
   (edit once, every screen updates)

## Screens and click map

| # | Screen | Key click | Goes to | Backend call |
|---|---|---|---|---|
| 1 | Home | Power tools tile / product card / Cart | Category / Product / Cart | collections, search, `activeOrder` |
| 2 | Category | Filter chip / product card | Same list / Product | search with facet filters |
| 3 | Product | 750W model / Check pincode / Add to cart | Same / Same / Cart | variant switch (no write) / `deliveryEstimate` / `addItemToOrder` |
| 4 | Cart | + / − / Remove / Checkout | Same / Same / Address | `adjustOrderLine` / `removeOrderLine` |
| 5 | Address | Continue to delivery | Delivery | `setOrderShippingAddress` |
| 6 | Delivery | Option / Continue to payment | Payment | `setOrderShippingMethod`, transition to `ArrangingPayment` |
| 7 | Payment | Pay ₹5,000 | Confirmation | Gateway → `addPaymentToOrder` |
| 8 | Confirmation | Continue shopping / Track order | Home / later | Worker sends email |

Wired in the prototype: navigation and back buttons. Described but not wired yet: filter
chips, variant switch, quantity stepper, Remove, Track order.

## Which roadmap step builds each screen

| Screens | Step |
|---|---|
| 1–3 Home, Category, Product | Step 3 |
| 4 Cart | Step 4 |
| 5–6 Address, Delivery | Step 5 |
| 7 Payment | Step 6 |
| 8 Confirmation | Step 7 |
| Pincode check on screen 3 | Step 8 |
