<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Granny O Project & Cloudflare Pages Static Export Rules (CRITICAL)

### 1. Static Export Architecture (Cloudflare Pages)
- This site deploys to **Cloudflare Pages** as a static HTML export (`npm run build` -> `out/` directory on Node 22).
- **Keep `output: "export"` and `images: { unoptimized: true }`** in `next.config.ts` at all times.
- **Do NOT use** Next.js `app/api/*` route handlers, `"use server"` Server Actions, `cookies()`, `headers()`, middleware, or dynamic SSR routes without `generateStaticParams()`.
- All interactive UI (cart, waitlist/pre-order forms, simulated checkout) must use `"use client"` components compatible with static export.
- Always run `npm run build` and verify `out/index.html` compiles cleanly before committing or opening a PR.

### 2. Business Scope & Storefront Guardrails
- **Brand:** Granny O — standalone nursery selling milkweed and native pollinator plants for Monarch butterfly habitat restoration alongside Monarch-themed merchandise (clothing, school supplies, children's books, gift bundles). Do not reference multi-nursery networks or external software platforms.
- **Fulfillment Split:**
  - **Live Native Plants:** Spring 2027 pre-order & waitlist (**Fort Wayne, Indiana local pickup only**).
  - **Monarch Merchandise:** In stock and **shipping nationwide now** for holiday gifting.
- **Simulated Credit Card Checkout:** Clearly label checkout as a **Simulated Demo Checkout (No Real Card Charged)** with a pre-filled demo card option (`•••• •••• •••• 4242`). Never collect or transmit real payment card numbers.
