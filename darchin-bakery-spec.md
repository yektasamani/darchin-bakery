# Darchin Bakery — Product Spec (v1 / MVP)

See `DESIGN.md` for full brand direction (colors, type, voice, logo).

## Goal

A home-bakery website that lets Darchin (a single home baker) showcase a
menu and take orders online, to start selling before a full storefront or
commercial kitchen exists. Not a marketplace, not multi-vendor — one
baker, one menu, small batch.

## v1 Ordering Model: Manual Order Form (no live payment)

Recommended starting point, given this is pre-launch and low-volume:

- Customer browses the menu, adds items to a cart (client-side only).
- At checkout, customer chooses **pickup** or **ship** (see Fulfillment,
  below), picks a date, and submits contact info.
- Submitting the form creates an **order request** (stored + emailed to
  the baker) — it is *not* a paid transaction yet. Confirmation copy
  should say something like "I'll confirm your order and send payment
  details within 24 hours" rather than implying the order is final.
- Baker follows up manually (text/email/Venmo/Zelle) to confirm and
  collect payment.

**Upgrade path**: once order volume justifies it, swap the manual
confirmation step for real checkout (Stripe Checkout or Payment
Intents) without changing the menu/cart/data model — just the final
step of the flow. Worth designing the order-submission step as its own
component now so it's a clean swap later.

## Fulfillment: Pickup vs. Ship

Since shipping is on the table:

- Each menu item gets a **`shipsWell: boolean`** flag (e.g. cookies and
  baklava ship fine; cream-frosted cupcakes generally don't). Items
  marked `false` should only be selectable for pickup, or show a note
  ("best picked up fresh — not available for shipping").
- The order form's "Pick a date" step becomes "Pick a date" +
  "Pickup or Ship" toggle. If Ship is chosen and the cart contains a
  pickup-only item, show a clear warning before checkout.
- Shipping needs a flat-rate or simple tiered shipping fee (start with a
  flat rate per order; refine later) — don't try to integrate real
  carrier rate calculation for v1.

## Core Pages

1. **Home** — hero, featured bakes (3–4), about preview, how-it-works,
   waitlist signup, footer (per DESIGN.md homepage flow).
2. **Menu** — full item list, filterable by category if the menu grows
   past ~10 items (cookies / pastries / cakes, etc.), add-to-cart per
   item.
3. **Item detail** (optional for v1, can be a modal instead of a full
   page) — larger photo, full description, allergens, `shipsWell` note,
   quantity + add to cart.
4. **Cart / Checkout** — line items, fulfillment choice (pickup/ship),
   date picker, contact form, order notes field, submit.
5. **Order confirmation** — "Thanks! I'll be in touch to confirm and take
   payment." Should feel personal, not transactional.
6. **About** — the "Bakes with meaning" story, full version.
7. **How It Works** — the 4-step explainer, expanded with FAQ-style detail
   (lead time needed, pickup location/hours, shipping regions if
   applicable).
8. **FAQ** — lead time, allergens, payment method, pickup location/hours,
   shipping regions and cost, cancellation policy.
9. **Contact** — simple form or mailto, plus Instagram link.

## Data Model (rough)

- **MenuItem**: id, name, description, price, category, photo(s),
  `shipsWell`, `active` (for seasonal/sold-out items), allergens (optional
  tags: nuts, dairy, gluten, etc.)
- **Order**: id, items[] (menuItemId, qty), fulfillment (`pickup` |
  `ship`), requestedDate, contact (name, email, phone), shippingAddress
  (if `ship`), notes, status (`requested` | `confirmed` | `fulfilled` |
  `cancelled`), createdAt
- **WaitlistSubscriber**: email, createdAt, source (optional — e.g. which
  page they signed up from)

For v1, an Order can just be an email notification + a row in a simple
database (or even a Google Sheet / Airtable via API) rather than a full
admin dashboard — a baker-facing admin UI is a fast-follow, not MVP.

## Out of Scope for v1

- Live payment processing (see Upgrade path above)
- Real-time inventory/capacity limits (e.g. "only 10 orders per pickup
  date") — start manual, automate once volume requires it
- Customer accounts/login (the homepage mockup shows an account icon —
  fine to keep in the header for future use, but no auth needed for v1)
- Multi-baker/marketplace features
- Carrier-integrated shipping rate calculation

## Open Questions (carried from DESIGN.md)

- Full initial menu (only 4 items designed so far)
- Which states/regions shipping will cover, if any, and cottage-food /
  shipping legal requirements for your state
- Pickup location + hours
- Final domain/social handle
