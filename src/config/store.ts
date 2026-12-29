export type BrandName = 'Apple' | 'Samsung' | 'Xiaomi' | 'Google' | 'Huawei' | 'Infinix' | 'Tecno';

export type CategoryFilter =
  'all' | 'brand-new' | 'uk-used' | 'swap-eligible' | 'wearables-audio' | 'accessories';

export const STORE_INFO = {
  brandName: 'FAAGO GADGETS',
  brandFirst: 'FAAGO',
  brandSecond: 'GADGETS',
  tagline: '...Your One-Stop Gadget Store',
  ownerPushName: 'Uc',
  phoneE164: '+2348085947887',
  phoneDisplayIntl: '+234 808 594 7887',
  phoneDisplayLocal: '0808 594 7887',
  whatsappDigits: '2348085947887',
  carrierNote: 'Airtel Nigeria',
  year: 2026,
  upgradeHeadline: 'Love it. Lease it. Upgrade it.',
  dealsTagline: 'Get the Best Deals Today!',
  genuineSeal: '100% Genuine Products',
} as const;

export const SUPPORTED_BRANDS: readonly BrandName[] = [
  'Apple',
  'Samsung',
  'Xiaomi',
  'Google',
  'Huawei',
  'Infinix',
  'Tecno',
] as const;

export const CATEGORY_TABS: ReadonlyArray<{ id: CategoryFilter; label: string }> = [
  { id: 'all', label: 'All Gadgets' },
  { id: 'brand-new', label: 'Brand New Phones' },
  { id: 'uk-used', label: 'UK Used Phones' },
  { id: 'swap-eligible', label: 'Swap Eligible' },
  { id: 'wearables-audio', label: 'Watch & Audio' },
  { id: 'accessories', label: 'Accessories' },
] as const;

export const TRUST_PILLARS = [
  {
    title: 'Genuine & Quality Products',
    description:
      'Every device is checked for original parts, clean IMEI, working biometrics, and sealed authenticity before handover.',
  },
  {
    title: 'Best Prices',
    description:
      'Honest Nigerian market pricing with instant swap offsets so you never overpay to upgrade.',
  },
  {
    title: 'Trusted & Reliable',
    description:
      'No surprises — request an unedited live video, Battery Health screenshot, and *#06# IMEI check on WhatsApp first.',
  },
  {
    title: 'Fast & Friendly Service',
    description:
      'Chat directly with the store desk on WhatsApp for quick stock confirmation, pickup, or delivery guidance.',
  },
] as const;

export const LIVE_PROOF_STEPS = [
  {
    step: '01',
    title: 'Pick your gadget or swap',
    detail:
      'Choose your model, storage, and finish — or run an instant trade-in estimate with your current phone.',
  },
  {
    step: '02',
    title: 'Request Live Video & IMEI Proof',
    detail:
      'Receive an unedited 360° video of the exact unit, Battery Health % screenshot, and *#06# IMEI check on WhatsApp.',
  },
  {
    step: '03',
    title: 'Confirm price & availability',
    detail:
      'Because FX shifts daily, we confirm the exact live price, condition notes, and delivery or pickup timing upfront.',
  },
  {
    step: '04',
    title: 'Inspect & finalize confidently',
    detail:
      'Verify Face ID / biometrics, True Tone, network unlock, and accessories before completing your order.',
  },
] as const;
