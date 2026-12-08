# Design Brief — Darchin Bakery

## Name & Meaning

**Darchin** (دارچین) — Persian for "cinnamon." The name is meant to evoke
warmth, comfort, and home — the feeling of walking into a kitchen where
something has been baking for hours. Voice and copy should lean into this
personal, "made by me, for people I love" register rather than a slick
commercial-bakery tone (see Voice, below).

## Logo

- **Primary**: watercolor illustration of two crossed cinnamon sticks with
  a small rose and a saffron/crocus flower, "Darchin" in a curved serif
  script above and "Bakery" below in the same serif, letter-spaced.
- **Alternative**: same mark inside a scalloped/ornate circular badge
  outline (Persian-tile-frame feel) — good for social avatars, stickers,
  packaging seals.
- **Submark**: a single letter "D" with the cinnamon-stick-and-flower
  accent — for favicons and small-format use.
- Keep the illustrated cinnamon-stick-and-flower motif consistent across
  all three; don't let alternate versions drift into a different style.

## Typography

- **Display / headers**: Playfair Display (serif) — used for the wordmark,
  page headlines, and section titles like "Bakes with meaning."
- **Body / UI**: Inter (sans-serif) — used for paragraph copy, nav labels,
  buttons, prices.
- Keep the pairing consistent: serif for anything that should feel warm
  and personal, sans for anything functional (menus, prices, form labels).

## Color Palette

| Role | Hex | Use |
|---|---|---|
| Cream (base bg) | `#F8F2EA` | primary background |
| Off-white | `#FFFDF9` | card/section backgrounds |
| Near-black | `#2F2622` | primary text |
| Warm brown (mid) | `#8B5E3C` | secondary text, icon strokes |
| Warm brown (dark) | `#5C3924` | headings, wordmark |
| Persian blue | `#3F6F8C` | primary CTA buttons, links, accents |
| Teal | `#4E9BA6` | secondary accent, small highlights |
| Dusty pink | `#D8A7A1` | soft accents (tags, small decorative use) |
| Sage green | `#A7B68D` | soft accents (icons, decorative use) |

Persian blue is the one "brand" color that should carry the most weight
after the neutrals — it's what keeps the palette from reading as purely
"cozy neutral bakery" and gives it the Persian-tile identity. Pink and
sage are supporting accents only; don't let either dominate a section.

## Patterns & Textures

- A Persian-tile-inspired blue floral repeat pattern — for backgrounds,
  packaging liners, or subtle section dividers. Use sparingly, at low
  opacity or in small doses (e.g. a tag, a card border), not as a full-page
  background.
- Kraft-paper texture — for packaging-related visuals (order confirmation
  imagery, "how it works" packaging step) — not for on-screen backgrounds.

## Icons

Simple line icons, consistent stroke weight, warm-brown stroke color:
whisk, oven mitt, stand mixer, leaf/sprig, heart, crossed cinnamon sticks,
tote/gift bag, cake slice. Used for the "How It Works" steps and small
decorative accents — not as a heavy illustration style.

## Brand Mood / Photography Direction

Warm, natural light. Persian tile / textile patterns in the background of
lifestyle shots. Real bakes (cookies, baklava, cardamom cupcakes) shot
close and textural rather than styled like a commercial catalog. Fresh
flowers (rose, small florals) as recurring props. Packaging shots (kraft
paper + twine + the branded tag) reinforce the "made with love, shipped
with care" feeling.

## Voice

First-person, warm, understated. Examples already in use:
- "Small batch. Made to order."
- "Warm, thoughtful bakes made with love."
- "Darchin means cinnamon — warmth, comfort, and home. I started baking
  for family and friends, and now I'm creating small batches made just
  for you."

Avoid corporate bakery copy ("artisan," "elevated," "curated") — the
voice is a person baking for people, not a brand baking for a market.

## Homepage Flow (reference)

1. **Header/Nav** — logo, Menu / How It Works / About / FAQ / Contact,
   account + cart icons. Always visible.
2. **Hero** — headline + subhead + two CTAs ("Browse Menu," "How It
   Works") over a photo of the bakes.
3. **Featured Bakes** — 3–4 items with photo, name, short description,
   price, add-to-cart / order action.
4. **About preview** — short "Bakes with meaning" blurb + photo, links to
   full story.
5. **How It Works** — numbered steps (Choose → Pick a date → Freshly
   baked → Pick up & enjoy — see Open Questions on adding a shipping
   branch here).
6. **Email signup / waitlist** — "Be the first to know," email capture.
7. **Footer** — logo, quick links, social, one-line brand reminder.

## Packaging & Social

- Packaging: kraft box/paper tied with twine, branded tag using the
  primary logo mark.
- Social stickers/badges: circular "Made With Love" badge, small vertical
  cards ("Freshly Baked Soon," "Made to Order," "Small Batch. Big
  Heart.") in the brand colors — reusable for Instagram Stories/highlights.

## Open (decide during build, update this file once settled)

- **Fulfillment model**: pickup-only vs. pickup + shipping. You mentioned
  you may ship — if so, the "How It Works" step 2/4 needs a fulfillment
  choice (pickup vs. ship) and packaging/pricing needs to account for
  shipping cost and shelf-stability of items (cookies ship well; cream-
  frosted cupcakes generally don't — may need a "ships well" flag per
  menu item).
- **Ordering model for v1**: manual order form (no live payment) vs. real
  checkout (Stripe) — see product spec for the recommended v1 approach and
  upgrade path.
- **Full menu list**: only 3–4 items are designed so far (Chocolate Chunk
  Cookie, Pistachio Baklava, Rose Cardamom Cupcake, Persian Love Cake) —
  needs a complete initial menu with prices before launch.
- **Domain/handle**: confirm `darchinbakery` (or similar) is available
  as a domain and on Instagram before locking it into copy everywhere.
- **Local cottage-food/health-permit rules**: shipping baked goods across
  state lines and selling from a home kitchen are both subject to state
  cottage-food laws — worth checking your state's rules before launch
  (this affects what you're legally allowed to sell online and ship).
