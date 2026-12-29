# Design System — FAAGO GADGETS

Last updated: `2026-12-29`

Anchored directly to pixel-sampled colours from the client flyer (`src/assets/branding/faago-flyer-original.jpg`, `1254 × 1254 px`), paired with calm Apple-style architectural restraint, **zero purple SaaS gradients**, and **WCAG 2.2 AA/AAA** contrast across every text pairing.

---

## 1. Sampled Flyer Palette & CSS Tokens (`src/styles/index.css`)

| Token                     | Hex       | Sample Source / Role                                  | Contrast Proof                                                                                                             |
| ------------------------- | --------- | ----------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `--color-navy-deep`       | `#05195F` | Flyer banner / pill navy — dark bands, primary anchor | **`16.02:1 AAA`** on `#FFFFFF`                                                                                             |
| `--color-brand-navy`      | `#0B2272` | Flyer `FAAGO` wordmark (`#152172`) refined            | **`14.13:1 AAA`** on `#FFFFFF`                                                                                             |
| `--color-brand-blue`      | `#2168D6` | Flyer `GADGETS` electric cobalt — links, active rings | **`5.23:1 AA`** on `#FFFFFF`                                                                                               |
| `--color-brand-blue-dark` | `#1751B3` | Deepened hover cobalt                                 | **`7.33:1 AAA`** on `#FFFFFF`                                                                                              |
| `--color-gold`            | `#FECF09` | Flyer `SWAP!` & `Shop Now` yellow                     | **`10.79:1 AAA`** on `#05195F` · **`12.18:1 AAA`** w/ `#0B152E` ink · **`1.48:1 FAIL`** on white (**FORBIDDEN on light!**) |
| `--color-gold-hover`      | `#EABD00` | Gold button hover                                     | Used with `#0B152E` ink                                                                                                    |
| `--color-whatsapp`        | `#15803D` | Accessible WhatsApp CTA on light canvas               | **`5.02:1 AA`** with `#FFFFFF` text                                                                                        |
| `--color-whatsapp-bright` | `#25D366` | Official WhatsApp badge icon on dark navy only        | **`9.12:1 AAA`** w/ `#0B152E` ink · **`1.98:1 FAIL`** w/ white                                                             |
| `--color-canvas`          | `#F5F7FB` | Cool architectural page background                    | Matches pure-light hardware photography                                                                                    |
| `--color-surface`         | `#EDF2FA` | Subtle tint panels & icon frames                      | Hairline `#D8E1F0` borders                                                                                                 |
| `--color-border`          | `#D8E1F0` | Crisp `1px` separation                                | Replaces heavy card shadows                                                                                                |
| `--color-ink`             | `#0B152E` | Primary ink, headlines, prices                        | **`18.09:1 AAA`** on white / **`16.87:1 AAA`** on canvas                                                                   |
| `--color-muted`           | `#4A5975` | Captions, metadata, helper copy                       | **`7.05:1 AAA`** on white / **`6.58:1 AA`** on canvas                                                                      |

Hardware swatch accents (color selector dots ONLY, never text on white): Glacier `#3E62A1`, Silver `#D5D3D8`, Black `#37383D`, Burgundy `#511032`.

---

## 2. Typography & Nigerian Naira (`₦` / `U+20A6`) Harmony

- **Display & Prices:** `Manrope` (`@fontsource/manrope/latin-{400..800}.css`, bundled locally).
- **Body, Controls & Labels:** `DM Sans` (`@fontsource/dm-sans/latin-{400..700}.css`, bundled locally).
- **`FaagoNaira` (`U+20A6` Fallback):** Reuses `D-PLUG Enterprises`'s verified `KI-011` fix — `@fontsource/inter` `latin-ext` WOFF2 (`unicode-range: U+20A6`) loaded right after `Manrope` and `DM Sans` so every `₦` glyph renders crisply with weight-matched double bars across Windows/Android/iOS without external Google Fonts requests.
- **Tabular Numerals:** `.tabular-money` enforces `font-variant-numeric: tabular-nums lining-nums; font-feature-settings: "tnum" 1, "lnum" 1;` on every price, trade-in estimate, and bag total.
- **Inputs locked `>=16px`** to prevent iOS Safari zoom on focus.

---

## 3. Spacing, Elevation, Motion & Logo Rules

- **Radii:** Buttons/inputs `10px–12px` (pill for primary CTAs); cards `20px`; hero showcase & dark bands `24px–28px`.
- **Elevation:** Hairline-first (`border-border` + subtle `#0B152E` alpha `0.04–0.10` shadows). Zero neon glows.
- **Motion:** Subtle `transform` + `opacity` transitions (`150ms–240ms`, `cubic-bezier(0.2, 0, 0, 1)`), honoring `prefers-reduced-motion: reduce`.
- **Brand Logo (`BrandLogo.tsx`):** Uses deterministically extracted `faago-mark-transparent.png` paired with crisp `Manrope` wordmark (`FAAGO` `#0B2272` + `GADGETS` `#2168D6`). On dark `#05195F` surfaces, wraps the mark inside a crisp white rounded tile (`surface="dark"`).
