# PICA IME – Bilingual pizzeria website

A production-oriented restaurant website for the fictional pizzeria **PICA IME**: Albanian (default) and English, interactive menu with sizes and live pricing, cart, and WhatsApp checkout. It is built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 and Lucide icons, and the data layer is Supabase-ready.

> **Demo content.** The address, phone, WhatsApp number, e-mail, map coordinates and social links in `config/restaurant.ts` are **fictional placeholders**, and the site says so in the footer. Replace them before going live.

---

## Quick start

```bash
npm install
npm run dev          # http://localhost:3000 → redirects to /sq/
```

Production build:

```bash
npm run build
npm start
```

Other scripts:

| Script | Purpose |
| --- | --- |
| `npm run typecheck` | TypeScript check (`tsc --noEmit`) |
| `npm run db:seed-sql` | Regenerates `supabase/seed.sql` from the sample data in `/data` |

Requires Node.js 20.9 or newer.

## Environment variables

Copy `.env.example` to `.env.local`. **Every variable is optional:** the site runs fully on the bundled sample data.

| Variable | Exposed to browser | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | yes | Canonical origin, e.g. `https://www.picaime.al`. Used for canonical URLs, hreflang, the sitemap, Open Graph and JSON-LD. On Vercel it falls back to `VERCEL_PROJECT_PRODUCTION_URL`; locally it is `http://localhost:3000`. **Set it in production.** |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | yes | Number that receives orders, digits only in international format (e.g. `3556XXXXXXXX`). Defaults to the fictional demo number. |
| `SUPABASE_URL` | no | Supabase project URL. With `SUPABASE_ANON_KEY` set, the menu, categories and offers are read from the database. |
| `SUPABASE_ANON_KEY` | no | Public anon/publishable key, protected by Row Level Security. Needed for the admin panel; it is also sent to the browser only on admin pages, for photo uploads. |
| `SUPABASE_SERVICE_ROLE_KEY` | no | **Not needed.** The admin panel writes with the signed-in owner's session under RLS. Never prefix it with `NEXT_PUBLIC_`. |

## Deploying to Vercel

1. Push the project to a Git repository and import it in Vercel (framework preset: **Next.js**; no build settings to change).
2. Add the environment variables above. At minimum set `NEXT_PUBLIC_SITE_URL` to the final domain and `NEXT_PUBLIC_WHATSAPP_NUMBER` to the restaurant's real number.
3. Deploy, then add the custom domain. If you use both `www` and the bare domain, redirect one to the other.
4. In Google Search Console, verify the domain and submit `https://<domain>/sitemap.xml`.

All public pages are statically generated, with ISR every 5 minutes (`revalidate = 300`) so database edits show up without a redeploy.

## What's included

**Pages and URLs** (trailing slashes, one URL per page per language):

| Page | Albanian | English |
| --- | --- | --- |
| Home | `/sq/` | `/en/` |
| Menu | `/sq/menu/` | `/en/menu/` |
| About | `/sq/rreth-nesh/` | `/en/about-us/` |
| Offers | `/sq/ofertat/` | `/en/offers/` |
| Contact | `/sq/kontakt/` | `/en/contact/` |
| Checkout (noindex) | `/sq/porosia/` | `/en/checkout/` |

- `/` permanently redirects to `/sq/`, and un-prefixed paths (`/menu`) redirect to their Albanian version. There is no browser-language sniffing.
- Mixed combinations such as `/sq/about-us/` return **404**, so there are no duplicate URLs.
- The language switcher uses real `<a hreflang>` links to the equivalent page, computed from one route map (`i18n/routes.ts`). Pages without an equivalent fall back to the homepage of the target language.

**Ordering**
- Menu with 8 categories and 37 products: category filter, accent-insensitive search (`kerpudha` finds *Kërpudha*), favourites and vegetarian filters, and no reloads.
- Pizzas come in four sizes (26 / 30 / 36 / 45 cm), each with its own price. The price updates as soon as a size is picked, on the card or in the details modal.
- Cart: add, remove, quantities (1–30), and one line per product size. It is persisted in `localStorage` and synced across tabs. Prices are **always re-resolved from the server catalog**, so stale or tampered stored data cannot change a price, and unknown items are dropped.
- Delivery fee of 150 ALL, free from 2,500 ALL, with a 600 ALL minimum for delivery (configurable). Pickup is free.
- Checkout with validation (name, phone, address for delivery, notes ≤ 500 characters) and a full order summary. It opens `wa.me/<number>?text=…` with a formatted order message in the visitor's language.
- The contact form validates input and opens a prefilled WhatsApp message.

**SEO**
- Unique, hand-written title and description for every page in each language.
- Self-referencing canonical on every page, plus reciprocal `hreflang` (`sq-AL`, `en`, `x-default` → Albanian).
- Localized Open Graph (`og:locale` plus alternate) and Twitter cards, with a branded 1200×630 OG image.
- JSON-LD: `Restaurant`/`LocalBusiness` (address, geo, opening hours, price range, menu URL; `sameAs` is emitted once `isDemo` is false), `Menu` with a price for every size, `OfferCatalog` and `BreadcrumbList`.
- `sitemap.xml` with both languages and `xhtml:link` alternates. `robots.txt` allows everything except the checkout pages.
- Semantic HTML: one H1 per page, logical H2/H3 order, `<address>`, `<nav>` with labels, and descriptive alt text in each language.

**Accessibility and performance**
- Native `<dialog>` for the cart, product details and mobile navigation (focus trapping, Esc). Size choices are native radio groups, and there is a skip link, live regions and `prefers-reduced-motion` support.
- All photos are self-hosted in `public/images` and served through `next/image` (AVIF/WebP, responsive `sizes`, lazy below the fold, priority hero). Fonts come through `next/font` with Albanian `latin-ext` glyphs.
- Security headers in `next.config.ts` (HSTS, nosniff, frame options, referrer and permissions policy). JSON-LD is serialized safely, and WhatsApp text is sanitized and length-limited.

## Project structure

```
app/
  [lang]/layout.tsx        Root layout per language (html lang, fonts, providers, Restaurant JSON-LD)
  [lang]/page.tsx          Homepage
  [lang]/[page]/page.tsx   All other localized pages (slug → route key via i18n/routes.ts)
  [lang]/not-found.tsx     In-layout 404
  global-not-found.tsx     404 for URLs outside any locale
  admin/                   Admin panel: login/, (panel)/ products, categories, offers, settings, account
  sitemap.ts  robots.ts  manifest.ts  icon.svg  apple-icon.png  globals.css
components/
  admin/       Admin UI: shell, forms (product, offer, settings), tables, photo upload, UI kit
  layout/      Header, Footer, PageHeader
  navigation/  LanguageSwitcher
  homepage/    Hero, FeaturedProducts, Highlights, OffersPreview, AboutPreview, ContactPreview
  menu/        MenuBrowser (filters + search)
  products/    ProductCard, ProductModal, SizeSelector, ProductGrid, badges
  cart/        CartProvider (state + persistence), CartDrawer, CartLineItem, CartSummary, QuantityStepper, AddedToast
  checkout/    CheckoutForm
  contact/     ContactDetails, ContactForm, MapEmbed
  offers/      OfferCard
  pages/       Page-level views (Menu, About, Offers, Contact, Checkout)
  providers/   I18nProvider (client-safe dictionary slice), SettingsProvider (restaurant settings)
  ui/          Logo, LogoMark, buttons, headings, breadcrumbs, JSON-LD, icons
config/        restaurant.ts (default settings + link helpers) · site.ts (site URL, OG image)
data/          SAMPLE categories, products (with sizes), offers – bilingual
i18n/          config.ts (locales), routes.ts (localized slugs), dictionaries/sq.ts + en.ts
lib/           data/catalog.ts + data/settings.ts (repositories), supabase/server.ts, seo.ts, jsonld.ts,
               cart.ts, whatsapp.ts, validation.ts, format.ts, localize.ts
  admin/       supabase.ts (session + admin guard), actions.ts (Server Actions), queries.ts, types.ts
supabase/      schema.sql (tables, RLS, storage) · migrations/ (002 admin, 003 storage limits,
               004 cleanup) · seed.sql (generated by scripts/generate-seed.mjs)
proxy.ts       "/" → "/sq/" redirect and admin session gate (Next 16 "proxy", formerly middleware)
```

### How the pieces fit

- **Data and UI are separate.** Components never import `/data` directly. They get data from `lib/data/catalog.ts`, which returns the Supabase content when it is configured and reachable, and otherwise the sample data. If the database errors, the site logs a warning and keeps working on the sample data.
- **Localization happens on the server.** Products are stored with `{ sq, en }` fields (mirroring the `*_sq` / `*_en` columns) and localized before they reach client components, so each page ships only its own language.
- **One shared component per feature.** There are no per-language copies. To reuse the project for another restaurant, change the dictionaries, `/data` and the images. Contact details, hours and delivery rules are edited in the admin panel (defaults in `config/restaurant.ts`).

## Database (Supabase)

1. Create a Supabase project and run, in the SQL editor: `supabase/schema.sql`, `supabase/migrations/002_admin.sql`, `supabase/migrations/003_storage_hardening.sql`, then `supabase/seed.sql`. (`004_drop_page_seo.sql` is only for databases created before that table was removed.)
2. Set `SUPABASE_URL` and `SUPABASE_ANON_KEY` and redeploy. The menu is then served from the database.

The tables are `categories`, `products`, `product_sizes` (per-size prices), `offers` (with `active` and optional `starts_at`/`ends_at`), `restaurant_settings` (a single row) and `admin_users`. Every content table has bilingual columns. RLS gives the public read-only access (active offers only), and writes require an authenticated user listed in `admin_users`. A public `menu-images` storage bucket holds product photos, with uploads restricted to admins.

> Verified on a live Supabase project: the schema, migration 002 and the seed run cleanly, the site reads the menu and settings from the database, and anonymous writes are refused by RLS. If the database is unreachable, the site falls back to the sample data.

### Admin panel (`/admin`)

The restaurant owner manages the site at **`https://<domain>/admin/`**, with no code involved. The panel is in Albanian.

| Section | What the owner can do |
| --- | --- |
| **Paneli** | Overview: products on the menu, hidden products, active offers, recent changes, quick actions |
| **Produktet** | Add, edit and delete products. Bilingual name, descriptions and ingredients. Photo upload (resized in the browser to max 1600 px WebP). Sizes with their own prices, with one-click standard pizza sizes. Instant switches for *Në meny* (available) and *Në kryefaqe* (featured). Badge, vegetarian, spicy, order |
| **Kategoritë** | Add, rename, describe and delete categories. Reorder with arrows. A category that still has products can't be deleted |
| **Ofertat** | Add, edit and delete offers. Active switch, optional start and end dates, regular price with automatic saving percentage |
| **Restoranti** | Name, WhatsApp number for orders, phones, e-mail, address, map coordinates, opening hours, delivery fee, free-delivery threshold, minimum order, delivery time and area, social links, demo-notice switch |
| **Llogaria** | Change password |

Every save refreshes all public pages immediately (`revalidatePath`).

**Security**
- Login is Supabase Auth (email and password) with cookie sessions via `@supabase/ssr`. `proxy.ts` refreshes the session and redirects signed-out visitors to `/admin/login/`.
- Every admin page and Server Action re-checks the session **and** membership in `admin_users` on the server.
- All writes run with the admin's own session (anon key plus user JWT), so Postgres RLS (`is_admin()`) is the final gate. The service-role key is **not** used.
- `/admin` is `noindex`, `no-store`, and disallowed in `robots.txt`.
- Input is validated and length-limited on the server. Images are accepted only from `/images/…` or the project's own `menu-images` bucket. Replaced or deleted photos are removed from storage.

### Setting up the admin panel (once per client)

1. In the Supabase SQL editor run, in order: `supabase/schema.sql`, `supabase/migrations/002_admin.sql`, `supabase/migrations/003_storage_hardening.sql`, then (optionally) `supabase/seed.sql`.
2. **Authentication → Users → Add user → Create new user**: the owner's e-mail and a strong password, with *Auto Confirm User* ticked.
3. Make that user an admin (SQL editor):
   ```sql
   insert into public.admin_users (user_id, role)
   select id, 'owner' from auth.users where email = 'owner@example.com';
   ```
4. Recommended: **Authentication → Sign In / Providers → Email**, turn off *Allow new users to sign up*. Outsiders could not edit anything anyway, because RLS requires `admin_users`.
5. The owner signs in at `/admin/` and should replace the demo details under **Restoranti**, then turn off the demo notice.

Forgotten password: reset it in Supabase (**Authentication → Users → … → Send password recovery** or set a new password), and the owner can then change it under **Llogaria**.

## Before going live – checklist

- [ ] Real details entered in **/admin → Restoranti** (or as fallback in `config/restaurant.ts`): address, phone, WhatsApp, e-mail, coordinates, hours, delivery rules and social links. Then turn off the demo notice, which also enables `sameAs` in JSON-LD.
- [ ] `NEXT_PUBLIC_WHATSAPP_NUMBER` set to the restaurant's WhatsApp number, and a test order sent from a phone.
- [ ] `NEXT_PUBLIC_SITE_URL` set to the production domain.
- [ ] Real menu, prices and photos, either in `/data` or in Supabase.
- [ ] Photos: the current ones are from Unsplash (free licence). Ideally replace them with the restaurant's own photography.
- [ ] Have the offer conditions, alcohol (18+) wording and VAT statement reviewed by the owner.
- [ ] Optional: a privacy notice for the Google Maps embed, analytics, and a Content-Security-Policy header.
- [ ] Google Search Console and Google Business Profile, using the same name, address and phone as on the site.
