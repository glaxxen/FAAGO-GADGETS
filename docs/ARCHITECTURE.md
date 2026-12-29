# Frontend Architecture — FAAGO GADGETS

## 1. Stack & Principles

- **React 19.3.1 + TypeScript 5.9.3 (strict) + Vite 8.4.6 + Tailwind CSS v4.3.5 + Radix UI (`radix-ui`) + Sonner + Lucide Icons.**
- **Zero backend / zero router bloat:** Single fast storefront shell (`src/App.tsx`) with smooth section anchors (`scroll-mt-24`) and lightweight local React state for filters, search, configurator modal, Swap Estimator, and Inquiry Bag.
- **Zero external API dependencies:** Works instantly even on flaky mobile connections; every conversion exits cleanly to `https://wa.me/2348085947887?text=...` or `tel:+2348085947887`.

## 2. Core Utilities

- `src/lib/money.ts`: Integer Naira math (`formatNaira`, `calcSwapTopUp`, `sumBagTotal`) — safe integers only, zero floats, `₦` formatting via `Intl.NumberFormat('en-NG')` with explicit `₦` prefix.
- `src/lib/whatsapp.ts`: Typed message builders (`buildProductOrderUrl`, `buildSwapRequestUrl`, `buildBagOrderUrl`, `buildUpgradeInquiryUrl`, `buildGeneralChatUrl`) — every message opens warmly with `"Hi Uc (FAAGO GADGETS), ..."` and includes structured bullets.
- `src/lib/clipboard.ts`: Safe `navigator.clipboard.writeText` wrapper with honest fallback handling.

## 3. State Architecture (`src/App.tsx`)

- `activeCategory`: `'all' | 'brand-new' | 'uk-used' | 'wearables-audio' | 'accessories'`
- `activeBrand`: `'all' | 'Apple' | 'Samsung' | 'Xiaomi' | 'Google' | 'Huawei' | 'Infinix' | 'Tecno'`
- `sortBy`: `'featured' | 'price-asc' | 'price-desc'`
- `searchQuery`: string (shared with SearchOverlay `Cmd/Ctrl+K`)
- `selectedProduct`: `Product | null` (drives `ProductDetailModal` w/ storage & finish pickers)
- `bagItems`: `BagItem[]` (persisted cleanly in `localStorage` under versioned key `faago_bag_v1` with safe JSON guard)
- `previewDismissed`: boolean (dismissible top preview bar)
