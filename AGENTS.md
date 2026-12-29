# AGENTS.md — Permanent Instructions for FAAGO GADGETS

Every AI agent or developer editing this repository must follow these rules strictly.

---

## Core Scope & Honesty Rules

1. **Frontend-only static storefront.** Do **not** add databases, Supabase, authentication, fake card checkouts, fake order tracking backends, or unused server SDKs unless the owner explicitly requests a backend phase.
2. **Real contact wiring only.** Every order, swap estimate, upgrade inquiry, and bag checkout routes to **`https://wa.me/2348085947887?text=...`** or **`tel:+2348085947887`**. Never replace the real phone number with placeholders.
3. **Honest copy only.** Never fabricate physical store addresses, CAC numbers, customer testimonials, star ratings, sold-unit counters, APR/lease contracts, or banking/BNPL partner logos. Never guess `~Uc`'s full name.
4. **Preserve client brand assets untouched.** Keep `src/assets/branding/faago-flyer-original.jpg` byte-identical (verified SHA-256: `BA2CD5E8360E718CCF7174083934161596C640F20638F190E965A8709DF3D24B`). Never publish `~Uc`'s personal WhatsApp portrait photo without explicit written consent.
5. **Illustrative pricing clarity.** Always keep the calm indicative-pricing notice beside catalog prices and swap estimates until `~Uc` delivers a live daily stock sheet.

---

## Engineering & Design System Non-Negotiables

6. **Integer Naira math (`src/lib/money.ts`).** Store and compute all prices, swap credits, top-ups, and bag totals as **safe integer Naira (`number`)**. Never use floating-point currency math.
7. **WCAG 2.2 AA/AAA contrast.** Follow `docs/DESIGN-SYSTEM.md`. Never place gold (`#FECF09`) or bright WhatsApp green (`#25D366`) text on white/light backgrounds. Use `#0B152E` ink on `#FECF09`, `#FECF09` on `#05195F`, and `#FFFFFF` on `#15803D`.
8. **Zero generic AI visual clutter.** No purple/indigo SaaS gradients, no glowing neon blobs, no emoji UI icons (`lucide-react` exclusively), no nested card soup, no dark/light mismatched product backdrops.
9. **Local typography & `₦` glyph harmony.** Bundle `Manrope`, `DM Sans`, and `FaagoNaira` (`U+20A6` fallback via `@fontsource/inter` `latin-ext`) locally. Apply `.tabular-money` (`tabular-nums lining-nums`) on every price.
10. **Mobile-first Nigerian ergonomics.** Design for `320px–430px` phones first, `>=44×44px` tap targets, `>=16px` input font sizes (prevent iOS Safari zoom), `scroll-mt-24` on anchored headings, `env(safe-area-inset-bottom)` on sticky mobile bars, and zero external hotlinks.
11. **Windows PowerShell 5.1 convention.** Avoid bash-only `&&` chains in PowerShell snippets documented in markdown; use cross-platform `npm run ...` scripts.
12. **Honest verification.** Run `npm run check` and Playwright Chromium visual inspection across desktop and mobile viewports before claiming any deliverable complete. Never push or deploy without explicit user approval.
