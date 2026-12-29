# PLAN.md — FAAGO GADGETS Delivery Roadmap

All phases run strictly **frontend-only** inside `c:\Users\BraveMgmt\Desktop\CLIENT_APS\FAA`.

---

## Phase 00 — Documentation, Brand Extraction & Studio Assets

- Preserve original client flyer untouched (`faago-flyer-original.jpg`, SHA-256 verified).
- Deterministically extract transparent cart-phone-swoosh mark + favicons + PWA icons.
- Write 14-file markdown strategy/engineering suite (`README`, `AGENTS`, `PLAN`, `TODO`, `CHANGELOG`, 9 `docs/*.md`).
- Generate cohesive, pure-light studio product renders (`src/assets/products/`), zero hotlinks.
- Initialize React 19 + TS 5.9.3 + Vite 8 + Tailwind v4 + Radix UI + Fontsource + Vitest + ESLint/Prettier.

## Phase 01 — Design System, Tokens, Layout Shell & Shared Primitives

- Implement `src/styles/index.css` with flyer-derived `@theme` tokens, `FaagoNaira` (`U+20A6`), `.tabular-money`, and reduced-motion rules.
- Build `src/lib/{utils,money,whatsapp,clipboard}.ts` and `src/config/store.ts`.
- Build accessible `src/components/ui/*` and `src/components/shared/{BrandLogo,PriceText,ConditionBadge,BrandMark}.tsx`.
- Build `Header`, `MobileActionBar`, and deep-navy `Footer`.

## Phase 02 — Interactive Storefront, Configurator & Swap Estimator

- Author typed `src/data/{catalog,swap-devices,faqs}.ts` covering all 7 flyer brands, late-2026 `iPhone Duo` & `iPhone 18 Pro` (4 exact colors), legacy UK-Used iPhones (`13–16 Pro Max`), Samsung, Xiaomi, Google Pixel, Huawei, Infinix, Tecno, Apple Watch, AirPods, and 3 accessories.
- Build all 9 storefront sections + `ProductDetailModal`, `InquiryBagDrawer`, and `SearchOverlay` (Cmd/Ctrl+K).
- Wire every CTA to live React state and formatted WhatsApp/Call/Clipboard actions.

## Phase 03 — Automated Testing & Multi-Viewport Visual QA

- Run Vitest unit suite (`money`, `whatsapp`, `swap-estimator`, `catalog-filter`).
- Capture headless Playwright Chromium (`chromium-1259`) screenshots across `320px`, `360px`, `390px`, `414px`, `768px`, `1024px`, `1280px`, `1440px` covering Hero, Catalog, Detail Modal, Swap Estimator, Inquiry Bag, and Footer.
- Assert `0px` horizontal overflow, `naturalWidth > 0` on all images, loaded `Manrope` / `DM Sans` / `FaagoNaira`, zero console/page errors, keyboard Escape dismissal, and live DOM state updates.
- Inspect every screenshot visually and apply polish fixes.

## Phase 04 — Final Verification & Handover

- Run `npm run check` (`typecheck`, `lint`, `format:check`, `test`, `build`).
- Update `TODO.md`, `CHANGELOG.md`, `docs/ASSET-INVENTORY.md`, and `docs/OWNER-HANDOVER.md`.
- Present `walkthrough.md` with embedded desktop/mobile screenshots and ready-to-send WhatsApp pitch copy for `~Uc`.
