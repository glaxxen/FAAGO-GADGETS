# UI/UX Guidelines — FAAGO GADGETS

## 1. Voice & Editorial Tone

- **Calm, authoritative, direct, Nigerian.** Never sound like spam or a loud roadside banner.
- Two-tone editorial section headers (learned directly from live `apple.com/shop/buy-iphone` capture): bold `#0B152E` lead sentence + `#4A5975` muted second clause (e.g., **"All models. Take your pick."**).
- Clear honesty around pricing & condition: disclose exact Grade (`Brand New`, `UK Used · Grade A+`, `Grade A`), Battery Health `%`, and indicative NGN disclaimer cleanly.

## 2. Anti-Patterns Explicitly Forbidden

- Purple/indigo SaaS gradients or neon glow backdrops
- Yellow (`#FECF09`) or bright WhatsApp green (`#25D366`) text on white/light backgrounds
- Emoji characters as UI icons (`lucide-react` exclusively)
- Cluttered promotional header stacks (3-tier retail chaos like `slot.ng`)
- Mixing dark lifestyle photography next to pure-white studio cutouts on the same row
- Fake 5-star reviews, fake stock countdown timers, invented street addresses, or lorem ipsum

## 3. Nigerian Mobile-First Ergonomics

- Primary target viewport: **`360px–430px` Android & iPhone**, verified down to **`320px`** and up to **`1440px`** desktop.
- Every interactive control enforces **`>=44×44px`** touch target size.
- Fixed bottom mobile action bar (`<768px`) respects **`env(safe-area-inset-bottom)`**: `Call` | `Bag (n)` | `WhatsApp`.
- Anchored sections below sticky header enforce **`scroll-mt-24`** so jumped headings are never covered.
- All images bundled locally from `src/assets/products/` (zero unreliable hotlinks).
- Accessible keyboard navigation (`Tab`, `Enter`, `Space`, `Escape` on dialogs/drawers/search overlay, visible `:focus-visible` ring).

## 4. Live Proof Verification UX

Every smartphone detail view includes the **4-Point Live Proof Protocol** before payment:

1. Unedited 360° video of the exact unit on WhatsApp
2. Real Battery Health `%` screenshot (for UK-Used units)
3. `*#06#` IMEI / unlock verification
4. Face ID / Biometrics & True Tone display test
