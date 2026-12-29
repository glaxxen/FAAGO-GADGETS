# Design References & Live Visual Audit — FAAGO GADGETS

## 1. Live Rendered Screenshots (Playwright Chromium `chromium-1259`)

| Reference                                           | Viewport             | Status                     | Key Visual Takeaways                                                                                                                                                                                                                                                                                                                                      |
| --------------------------------------------------- | -------------------- | -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`apple.com/shop/buy-iphone`**                     | `390×844` (Mobile)   | **`200 OK`** (`64,203 B`)  | Single-line slim bar (mark left; Search/Bag/Menu right); clean Upgrade top line; bold tight-tracked heading; scrollable pill tabs; two-tone editorial header (`All models.` / `Take your pick.`); rounded pure-white card with **`iPhone Duo`** foldable centered over generous whitespace + 2-dot color swatches below. **Primary aesthetic reference.** |
| **`slot.ng`**                                       | `1440×900` (Desktop) | **`200 OK`** (`548,548 B`) | Overloaded 3-tier header stack, jarring holiday color clashes, broken button strikethrough glitch, mixed white/dark product photos, loud neon-green `In stock` pills. Cards 2–3 visually confirm **Black & Burgundy iPhone 18 Pro** stock exists in Nigeria. **Primary anti-clutter benchmark.**                                                          |
| **`onedosh.com`** _(prior D-PLUG verified capture)_ | Desktop + `390×844`  | **`200 OK`**               | Rounded hero stage inside clean margins, concise header, `₦` tabular numeral rhythm.                                                                                                                                                                                                                                                                      |

_(Quick checks on `apple.com` desktop timed out at 15s; `ogabassey.com` and `backmarket.com` were analyzed via web search and documentation rather than bypassed.)_

## 2. Structural Patterns Borrowed (Zero Copied Branding/Code)

- **Apple Store:** Architectural whitespace, neutral `#F5F7FB` canvas framing `#FFFFFF` product cards, two-tone headers, finish swatch dots, progressive storage configurator, accessory pairing.
- **Back Market:** Transparent grading tiers (`Grade A+`, `Grade A`), inspection checklist beside primary CTA.
- **Swappa:** IMEI verification framing & transparent fair-value mindset.
- **Ogabassey / Pointek:** Prominent **Device Swap / Trade-In** estimator and **WhatsApp-first** sales resolution.
- **3CHUB:** Balanced coverage of **Xiaomi, Infinix, and Tecno** alongside Apple/Samsung/Pixel/Huawei.
