# Zain KW - Bio Links

Arabic-first bio-link landing page for Zain Kuwait, with three service links (Pay Bills / Charge Phone / Offers) and supporting legal pages (privacy, security, cookies).

## Run & Operate

- `pnpm run dev` — start the Vite dev server (port 5000)
- `pnpm run build` — production build into `dist/public`
- `pnpm run serve` — preview the production build
- `pnpm run typecheck` — TypeScript check across the project

## Stack

- React 19 + Vite 7 + TypeScript 5.9
- Routing: wouter
- Styling: Tailwind CSS v4 (via `@tailwindcss/vite`)
- UI primitives: Radix UI + shadcn-style components in `src/components/ui`
- Arabic font: Google "Cairo" (imported at the top of `src/index.css`)

## Where things live

- `src/pages/` — route components: `Home.tsx`, `PrivacyPolicy.tsx`, `SecurityRules.tsx`, `CookiesPolicy.tsx`
- `src/components/ui/` — shadcn-style UI primitives
- `src/App.tsx` — wouter routes
- `src/index.css` — Tailwind layer, font import, theme tokens
- `index.html` — SEO meta, OpenGraph, Twitter card, JSON-LD schema, Arabic keywords
- `attached_assets/` — brand images (Zain swirl logo, OG image). Imported via `@assets/...`
- `public/` — static files served at the site root (favicon, robots.txt, opengraph.jpg)

## Architecture decisions

- Single-app structure at the project root. Previously a pnpm monorepo with `artifacts/zain-kw`; flattened so all code lives at the root.
- The page is right-to-left (`dir="rtl"` on `<html>`) with `lang="ar"`.
- Cookie consent state is persisted in `localStorage` under `cookies_accepted`.
- Verified badge is an inline SVG (blue circle + white check) next to the "زين KW" display name.

## Product

A single-page bio link page for Zain Kuwait with:
- Brand identity: Zain swirl logo, "زين KW" name with blue verified badge, Kuwait flag
- Three service buttons linking to Pay Bills, Charge Phone, Offers
- Cookie banner with an Arabic accept button
- Legal pages reachable from the cookie banner: privacy policy, security rules, cookies policy
- SEO: Arabic keywords (باقات زين, عروض زين, zain 5g, ...), OG, Twitter, JSON-LD schema

## User preferences

- Theme: dark background with subtle teal/lime radial accents (current palette: `#050a14` → `#0a1a1f` → `#0e1f24`).
- Verified badge: blue circle (Twitter-style) with white checkmark, sized roughly `w-7 h-7`.

## Gotchas

- The Google "Cairo" font `@import` in `src/index.css` MUST come before `@import "tailwindcss"` — PostCSS otherwise errors.
- `@assets/*` aliases resolve to the root-level `attached_assets/` directory.
- The Vite dev server reads `PORT` from the environment (default 5000). Vite's `strictPort: true` means a port collision will fail the server.
- Deployment is configured for `autoscale` in `.replit` (legacy from the workspace template). When publishing, switch to a static deployment that serves `dist/public` and builds with `pnpm run build`.
