# FAAGO GADGETS — Frontend Concept Storefront

> **"...Your One-Stop Gadget Store"**  
> Mobile-first, WhatsApp-first gadget storefront built specifically for **FAAGO GADGETS** (`+234 808 594 7887`, owner WhatsApp name: `~Uc`).

---

## Project Snapshot

| Attribute         | Value                                                                                          |
| ----------------- | ---------------------------------------------------------------------------------------------- |
| Brand Name        | **FAAGO GADGETS**                                                                              |
| Tagline           | `...Your One-Stop Gadget Store`                                                                |
| Phone / WhatsApp  | **`+234 808 594 7887`** (`0808 594 7887` · Airtel Nigeria)                                     |
| Market & Currency | Nigeria · NGN (`₦`, integer arithmetic — zero floats)                                          |
| Core Offers       | Brand New Phones · UK Used Phones · Accessories · Phone Swap (`WE DO SWAP!`) · Upgrade Inquiry |
| Brand Lineup (7)  | Apple · Samsung · Xiaomi · Google · Huawei · Infinix · Tecno                                   |
| Architecture      | **Frontend-only static SPA** (zero backend, zero database, zero fake checkout)                 |
| Order Resolution  | Real `https://wa.me/2348085947887?text=...` & `tel:+2348085947887` deep links                  |

---

## Quick Start

Prerequisites: Node.js `>=22.0.0`, npm `>=10.0.0`.

```powershell
# Install dependencies
npm install

# Run development server
npm run dev

# Full quality gate (typecheck, lint, format check, unit tests, production build)
npm run check
```

Available scripts: `dev`, `build`, `preview`, `typecheck`, `lint`, `lint:fix`, `format`, `format:check`, `test`, `test:watch`, `check`.

---

## Documentation Map (14 Markdown Files)

1. [AGENTS.md](./AGENTS.md) — Permanent engineering, design, honesty, and Windows shell rules
2. [PLAN.md](./PLAN.md) — Phased build roadmap (Phase 00–04)
3. [TODO.md](./TODO.md) — Active task completion checklist
4. [CHANGELOG.md](./CHANGELOG.md) — Refinement and verification log
5. [docs/CONVERSION-PSYCHOLOGY.md](./docs/CONVERSION-PSYCHOLOGY.md) — Dual-audience buyer & cold-outreach psychology
6. [docs/COLD-OUTREACH-STRATEGY.md](./docs/COLD-OUTREACH-STRATEGY.md) — Pitch playbook & WhatsApp scripts for `~Uc`
7. [docs/DESIGN-SYSTEM.md](./docs/DESIGN-SYSTEM.md) — Sampled flyer hex palette, WCAG 2.2 AA/AAA matrix & `FaagoNaira` (`U+20A6`)
8. [docs/UI-UX-GUIDELINES.md](./docs/UI-UX-GUIDELINES.md) — Nigerian mobile ergonomics, Live Proof protocol & anti-patterns
9. [docs/DESIGN-REFERENCES.md](./docs/DESIGN-REFERENCES.md) — Live Chromium & benchmark teardowns (`apple.com`, `slot.ng`, etc.)
10. [docs/PRODUCT-CATALOG-AND-PRICING.md](./docs/PRODUCT-CATALOG-AND-PRICING.md) — Verified late-2026 specs & NGN market ranges
11. [docs/ASSET-INVENTORY.md](./docs/ASSET-INVENTORY.md) — Preserved flyer SHA-256, extracted logo mark, local WebP/PNG inventory & fonts
12. [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) — Frontend-only state model, integer NGN helpers & WhatsApp URI builder
13. [docs/OWNER-HANDOVER.md](./docs/OWNER-HANDOVER.md) — Exact real-world inputs `~Uc` supplies to go live

---

## Honesty & Pricing Notice

Prices shown inside `src/data/catalog.ts` and trade-in bands in `src/data/swap-devices.ts` are **indicative December 2026 Nigerian retail estimates**. Confirm live daily stock, battery health, and FX rates directly with **FAAGO GADGETS** on WhatsApp (`+234 808 594 7887`). No fake street address, fake reviews, or unverified financial loan terms are included.
