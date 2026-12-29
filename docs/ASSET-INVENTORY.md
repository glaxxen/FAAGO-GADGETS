# Asset Inventory — FAAGO GADGETS

## 1. Preserved Client Brand Assets

- `src/assets/branding/faago-flyer-original.jpg` — Untouched archival copy of uploaded flyer (`1254 × 1254 px`, SHA-256 `BA2CD5E8360E718CCF7174083934161596C640F20638F190E965A8709DF3D24B`).
- `src/assets/branding/faago-mark-transparent.png` — Deterministic `System.Drawing` crop `(18,18,200,190)` + smooth alpha background extraction (`512×512` padded RGBA PNG).
- `public/favicons/favicon-32x32.png`, `public/favicons/apple-touch-icon.png` (`180×180`), `public/pwa/icon-192x192.png`, `public/pwa/icon-512x512.png`.
- **Excluded for privacy:** Personal WhatsApp profile portrait from `media_1798547195651_b79f080c.jpg`.

## 2. Local Bundled Typography (Zero External Font Requests)

- `@fontsource/manrope@6.0.0` (`latin` 400–800) — Display & prices
- `@fontsource/dm-sans@6.0.0` (`latin` 400–700) — UI body, controls, badges
- `@fontsource/inter` (`latin-ext` 400 + 700 subset via `@font-face` `unicode-range: U+20A6`) — **`FaagoNaira`** crisp Naira symbol fallback
- `lucide-react@1.96.0` — Inline UI icons (zero emoji UI icons)

## 3. Local Bundled Product Imagery (`src/assets/products/` — 24 Files, Zero Hotlinks)

> **Commercial-Launch Note:** All photos below are bundled locally for fast, reliable concept-preview display. Replace representative/press assets with `~Uc`'s real in-hand stock photos (or licensed vendor kits) before live commercial deployment.

| Asset File                                                                                                                | Source / Transparency Note                                                                                                  |
| ------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `hero-lineup.jpg`                                                                                                         | Cohesive studio render generated for concept preview (4 iPhone 18 Pro colors + foldable iPhone Duo)                         |
| `iphone-18-pro-burgundy.jpg`                                                                                              | Cohesive studio render generated for concept preview                                                                        |
| `iphone-18-pro-glacier.jpg`                                                                                               | Cohesive studio render generated for concept preview                                                                        |
| `iphone-duo.jpg`                                                                                                          | Deterministic centered portrait crop from `hero-lineup.jpg`                                                                 |
| `iphone-18-pro-silver.jpg`, `iphone-18-pro-black.jpg`, `iphone-17.jpg`                                                    | Representative Apple Pro/Base studio images (`fdn2.gsmarena.com/vv/bigpic/`) — replace with exact 2026 unit shots at launch |
| `iphone-15-pro-max.jpg`, `iphone-14-pro-max.jpg`, `iphone-13-pro-max.jpg`                                                 | GSMArena official studio thumbnails (`fdn2.gsmarena.com/vv/bigpic/`)                                                        |
| `samsung-s25-ultra.jpg`, `samsung-s24-ultra.jpg`, `google-pixel-9.jpg`, `apple-watch-ultra.jpg`, `apple-watch-series.jpg` | GSMArena official studio thumbnails                                                                                         |
| `xiaomi-redmi-note-15.jpg`, `huawei-pura-80-pro.jpg`, `infinix-note-50-pro.jpg`, `tecno-camon-40-pro.jpg`                 | Representative brand-series studio thumbnails (`fdn2.gsmarena.com/vv/bigpic/`)                                              |
| `airpods-pro-3.jpg`, `airpods-4.jpg`, `usbc-adapter-20w.jpg`, `magsafe-case.jpg`, `usbc-cable-2m.jpg`                     | Apple Store CDN `600×600` studio cutouts downloaded locally (`store.storeimages.cdn-apple.com`)                             |
