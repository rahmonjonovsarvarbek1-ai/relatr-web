# Relatr website

Marketing site, Privacy Policy, Terms of Service, Support and Delete Account pages for the **Relatr** mobile app.

- Next.js 15 (App Router), React 19, TypeScript (strict), Tailwind CSS v4
- next-intl with locale-prefixed routes: `/en` (default), `/uz`, `/ru`, `/ms`, `/zh`
- Legal pages are Markdown files in `content/legal/<locale>/`
- No cookies, no tracking by default. Optional cookieless Plausible behind an env variable.

## Quick start

```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
npm run build      # production build (needs internet for Google Fonts)
npm run start
npm run typecheck
npm run lint
npm run check:i18n # every locale has every key and both legal files
```

## Where things live

| What | Where |
| --- | --- |
| All placeholders (domain, emails, legal entity, App Store URL, dates) | `src/lib/site.ts` (the only file) |
| All marketing copy | `messages/<locale>.json` |
| Privacy Policy and Terms | `content/legal/<locale>/{privacy,terms}.md` |
| Languages and hreflang config | `src/i18n/routing.ts` |

Legal Markdown uses tokens such as `{{SUPPORT_EMAIL}}` and `{{LEGAL_ENTITY}}`. They are filled from `src/lib/site.ts` at build time, so placeholders stay in one file.

## Switch to "Download now"

1. Put the real link in `APP_STORE_URL` (`src/lib/site.ts`).
2. Set `NEXT_PUBLIC_APP_LIVE=true`.
3. Replace `public/images/app-store-badge.svg` with Apple's official badge.

## Add a language (including right-to-left)

1. Add the code to `locales` and an entry to `localeConfig` in `src/i18n/routing.ts` (set `dir: "rtl"` for RTL).
2. Create `messages/<code>.json` (copy `en.json`).
3. Create `content/legal/<code>/privacy.md` and `terms.md`.
4. Run `npm run check:i18n`.

## Images you must add

Until then the site uses graceful fallbacks (CSS phone screen, SVG logo, no OG image).

| File | Notes |
| --- | --- |
| `public/images/logo.png` | Your purple R logo |
| `public/images/og-image.png` | 1200x630 |
| `public/images/screenshots/screen-1.png` | Hero phone. Portrait, ratio about 9:19 |
| `public/images/screenshots/screen-2.png` | Optional side phone |
| `public/images/screenshots/screen-3.png` | Optional side phone |

`src/app/icon.png`, `src/app/apple-icon.png` and `public/favicon.ico` are generated placeholders of the R mark. Replace them with your final artwork.

## Deploy

**Vercel:** import the repo, framework preset Next.js, add the env variables from `.env.example`, deploy, then attach your domain.

**Cloudflare Pages:** use `@cloudflare/next-on-pages` (or OpenNext for Cloudflare). Build command `npx @cloudflare/next-on-pages`, output `.vercel/output/static`, compatibility flag `nodejs_compat`. Middleware runs on the edge runtime. Set the same env variables. Security headers from `next.config.mjs` may need to be mirrored in a `public/_headers` file.

## Notes

- `middleware.ts` lives in `src/` because the project uses a `src` directory (Next.js requirement).
- The CSP allows `'unsafe-inline'` scripts because Next.js injects inline bootstrap scripts. Tighten it later with nonces if you move to dynamic rendering.
- Legal text is a **draft**. Have a qualified lawyer review it before launch.
