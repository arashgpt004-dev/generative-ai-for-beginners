# گالری هارش — Gallery Harsh

A premium, editorial Persian (RTL) website for the home decor brand **گالری هارش**.
Content-first: it reads like an interior-design magazine, not a shop.

Slogan: **زیبایی در جزئیات خانه است**

## Stack

- Vite + React 18 + TypeScript
- React Router (client-side routes)
- Plain CSS design system (`src/styles/`)
- Self-hosted Persian typefaces via Fontsource: **Vazirmatn** (UI/body),
  **Estedad** (section headings), **Mirza** (large editorial headlines)

## Run

```bash
cd gallery-harsh
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build      # type-check + production build into dist/
npm run typecheck
```

In the Base44 sandbox the dev server is started by Compose. `vite.config.ts` adds
the preview host allowlist and HTTPS HMR settings only when `BASE44_PREVIEW_MODE=1`;
with the flag unset, Vite's defaults apply unchanged.

## Structure

```
src/
  data/        site copy, categories, articles, decor objects (content layer)
  lib/         search over the content layer
  components/  header, footer, cards, search, newsletter, motion helpers
  pages/       home, collections, category, journal, article, philosophy,
               contact, search, text pages, 404
  styles/      base tokens + home + inner pages
```

## Content model

Everything the site renders lives in `src/data/`:

- `categories.ts` — the eight editorial collections
- `articles.ts` — journal entries with Persian body copy, dates, reading time, tags
- `objects.ts` — the decor object gallery

`DecorObject` already carries optional `price` / `sku` fields, kept `null` in the
editorial phase. Adding a storefront later means adding cart/checkout routes and
filling those fields — the layout, typography and photography language stay as-is.

Search (`src/lib/search.ts`) normalizes Persian characters (ی/ك, ZWNJ, diacritics)
and matches articles, collections and objects.

## Photography

Editorial still-life and interior photography in warm beige/stone tones, stored in
`public/images/`. Each section uses a distinct photograph.

The hero and about photographs are hand-thrown ceramic still lifes by
[Amy Harrison](https://unsplash.com/@amy_harrison) on Unsplash (Unsplash License);
the remaining frames are curated editorial still lifes and interiors in the same
warm, neutral direction. Keep new imagery inside that palette — stone, clay,
linen, plaster, natural daylight — and avoid saturated colour.

## Notes

- The newsletter and contact forms are front-end only: the newsletter shows a local
  confirmation, the contact form hands the message to the visitor's mail client.
  Wire them to a provider before launch.
