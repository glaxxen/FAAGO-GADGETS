import airpods4Img from '@/assets/products/airpods-4.jpg';
import airpodsPro3Img from '@/assets/products/airpods-pro-3.jpg';
import appleWatchSeriesImg from '@/assets/products/apple-watch-series.jpg';
import appleWatchUltraImg from '@/assets/products/apple-watch-ultra.jpg';
import googlePixel9Img from '@/assets/products/google-pixel-9.jpg';
import huaweiPura80Img from '@/assets/products/huawei-pura-80-pro.jpg';
import infinixNote50Img from '@/assets/products/infinix-note-50-pro.jpg';
import iphone13PmImg from '@/assets/products/iphone-13-pro-max.jpg';
import iphone14PmImg from '@/assets/products/iphone-14-pro-max.jpg';
import iphone15PmImg from '@/assets/products/iphone-15-pro-max.jpg';
import iphone17Img from '@/assets/products/iphone-17.jpg';
import iphone18ProBlackImg from '@/assets/products/iphone-18-pro-black.jpg';
import iphone18ProBurgundyImg from '@/assets/products/iphone-18-pro-burgundy.jpg';
import iphone18ProGlacierImg from '@/assets/products/iphone-18-pro-glacier.jpg';
import iphone18ProSilverImg from '@/assets/products/iphone-18-pro-silver.jpg';
import iphoneDuoImg from '@/assets/products/iphone-duo.jpg';
import magsafeCaseImg from '@/assets/products/magsafe-case.jpg';
import samsungS24UltraImg from '@/assets/products/samsung-s24-ultra.jpg';
import samsungS25UltraImg from '@/assets/products/samsung-s25-ultra.jpg';
import tecnoCamon40Img from '@/assets/products/tecno-camon-40-pro.jpg';
import usbcAdapter20wImg from '@/assets/products/usbc-adapter-20w.jpg';
import usbcCable2mImg from '@/assets/products/usbc-cable-2m.jpg';
import xiaomiRedmiNote15Img from '@/assets/products/xiaomi-redmi-note-15.jpg';
import type { Product } from '@/types/product';

export const PRODUCTS: readonly Product[] = [
  {
    id: 'iphone-duo',
    brand: 'Apple',
    name: 'iPhone Duo (Foldable)',
    shortSpec: '7.6" Inner XDR · A20 Pro · Grade 5 Titanium',
    description:
      'Apple’s flagship book-style foldable pairing a 7.6-inch nano-texture inner display with a 5.4-inch cover screen, A20 Pro chip, and 48MP Dual Fusion cameras.',
    group: 'phone',
    condition: 'brand-new',
    conditionLabel: 'Brand New',
    simInfo: 'eSIM / Unlocked',
    swapEligible: true,
    featured: true,
    indicativeSwapOffsetNaira: 2_600_000,
    highlights: [
      'Factory sealed box',
      'Clean IMEI verified (*#06#)',
      'Unedited 360° WhatsApp video',
      'Factory unlocked worldwide',
    ],
    finishes: [
      { name: 'Star White', swatchHex: '#E8E6E1', imageSrc: iphoneDuoImg },
      { name: 'Night Sky', swatchHex: '#1F2A3C', imageSrc: iphone18ProBlackImg },
    ],
    storages: [
      { label: '256GB', priceNaira: 4_150_000 },
      { label: '512GB', priceNaira: 4_650_000 },
      { label: '1TB', priceNaira: 5_250_000 },
    ],
    defaultImage: iphoneDuoImg,
  },
  {
    id: 'iphone-18-pro-max',
    brand: 'Apple',
    name: 'iPhone 18 Pro Max',
    shortSpec: '6.9" ProMotion · Variable Aperture 48MP · A20 Pro',
    description:
      'Built for creators and heavy daily power users with a 6.9-inch 120Hz OLED display, 12GB RAM, vapor chamber cooling, and all-day battery life.',
    group: 'phone',
    condition: 'brand-new',
    conditionLabel: 'Brand New',
    simInfo: 'Physical + eSIM / Unlocked',
    swapEligible: true,
    featured: true,
    indicativeSwapOffsetNaira: 1_650_000,
    highlights: [
      'Factory sealed authentic unit',
      '4 official flyer finishes',
      'Clean IMEI verified (*#06#)',
      'Trade-in / swap eligible',
    ],
    finishes: [
      { name: 'Burgundy', swatchHex: '#642139', imageSrc: iphone18ProBurgundyImg },
      { name: 'Glacier', swatchHex: '#6F94C4', imageSrc: iphone18ProGlacierImg },
      { name: 'Silver', swatchHex: '#D9DCE1', imageSrc: iphone18ProSilverImg },
      { name: 'Black', swatchHex: '#2E3035', imageSrc: iphone18ProBlackImg },
    ],
    storages: [
      { label: '256GB', priceNaira: 2_850_000 },
      { label: '512GB', priceNaira: 3_250_000 },
      { label: '1TB', priceNaira: 3_780_000 },
    ],
    defaultImage: iphone18ProBurgundyImg,
  },
  {
    id: 'iphone-18-pro',
    brand: 'Apple',
    name: 'iPhone 18 Pro',
    shortSpec: '6.3" ProMotion · 48MP Fusion · A20 Pro',
    description:
      'Compact Pro flagship with variable physical aperture camera, Apple Intelligence in iOS 27, Ceramic Shield front & back, and crisp one-hand ergonomics.',
    group: 'phone',
    condition: 'brand-new',
    conditionLabel: 'Brand New',
    simInfo: 'Physical + eSIM / Unlocked',
    swapEligible: true,
    featured: true,
    indicativeSwapOffsetNaira: 1_350_000,
    highlights: [
      'Factory sealed box',
      'Glacier, Silver, Black & Burgundy',
      'Clean IMEI verified (*#06#)',
      'Trade-in / swap eligible',
    ],
    finishes: [
      { name: 'Glacier', swatchHex: '#6F94C4', imageSrc: iphone18ProGlacierImg },
      { name: 'Burgundy', swatchHex: '#642139', imageSrc: iphone18ProBurgundyImg },
      { name: 'Silver', swatchHex: '#D9DCE1', imageSrc: iphone18ProSilverImg },
      { name: 'Black', swatchHex: '#2E3035', imageSrc: iphone18ProBlackImg },
    ],
    storages: [
      { label: '256GB', priceNaira: 2_550_000 },
      { label: '512GB', priceNaira: 2_950_000 },
      { label: '1TB', priceNaira: 3_420_000 },
    ],
    defaultImage: iphone18ProGlacierImg,
  },
  {
    id: 'iphone-16-pro-max-uk',
    brand: 'Apple',
    name: 'iPhone 16 Pro Max',
    shortSpec: 'Grade A+ · Titanium · Factory Unlocked',
    description:
      'Hand-picked clean UK-used flagship verified for original OLED display, Face ID, True Tone, clean speaker clarity, and high Battery Health.',
    group: 'phone',
    condition: 'uk-used-a-plus',
    conditionLabel: 'UK Used · Grade A+',
    batteryHealth: '96% BH',
    simInfo: 'Factory Unlocked',
    swapEligible: true,
    featured: true,
    indicativeSwapOffsetNaira: 1_030_000,
    highlights: [
      'Battery Health screenshot sent',
      'Face ID & True Tone 100% OK',
      'Unopened original internal parts',
      '*#06# IMEI check before pay',
    ],
    finishes: [
      { name: 'Desert Titanium', swatchHex: '#C8A889', imageSrc: iphone18ProSilverImg },
      { name: 'Black Titanium', swatchHex: '#2E3035', imageSrc: iphone18ProBlackImg },
    ],
    storages: [
      { label: '256GB', priceNaira: 1_950_000 },
      { label: '512GB', priceNaira: 2_180_000 },
    ],
    defaultImage: iphone18ProSilverImg,
  },
  {
    id: 'samsung-s25-ultra',
    brand: 'Samsung',
    name: 'Galaxy S25 Ultra',
    shortSpec: '6.9" AMOLED 120Hz · S Pen · Quad Camera',
    description:
      'Flagship Android powerhouse featuring integrated S Pen, titanium frame, stunning anti-reflective display, and pro-grade telephoto zoom.',
    group: 'phone',
    condition: 'brand-new',
    conditionLabel: 'Brand New',
    simInfo: 'Dual SIM Unlocked',
    swapEligible: true,
    featured: true,
    indicativeSwapOffsetNaira: 560_000,
    highlights: [
      'Factory sealed genuine unit',
      'S Pen & 120Hz AMOLED tested',
      'Clean IMEI verified (*#06#)',
      'Swap eligible',
    ],
    finishes: [
      { name: 'Titanium Silverblue', swatchHex: '#BAC6D9', imageSrc: samsungS25UltraImg },
      { name: 'Titanium Gray', swatchHex: '#8E8B82', imageSrc: samsungS24UltraImg },
    ],
    storages: [
      { label: '256GB', priceNaira: 1_280_000 },
      { label: '512GB', priceNaira: 1_450_000 },
    ],
    defaultImage: samsungS25UltraImg,
  },
  {
    id: 'iphone-15-pro-max-uk',
    brand: 'Apple',
    name: 'iPhone 15 Pro Max',
    shortSpec: 'Grade A+ · 5x Telephoto · USB-C',
    description:
      'Clean UK-used Natural Titanium favourite offering Action Button, USB-C fast charging, 5x optical zoom, and verified strong battery.',
    group: 'phone',
    condition: 'uk-used-a-plus',
    conditionLabel: 'UK Used · Grade A+',
    batteryHealth: '92% BH',
    simInfo: 'Factory Unlocked',
    swapEligible: true,
    featured: true,
    indicativeSwapOffsetNaira: 840_000,
    highlights: [
      'Verified 92% Battery Health',
      'Face ID & True Tone working',
      'Zero cracks or screen swaps',
      'Live WhatsApp video on request',
    ],
    finishes: [{ name: 'Natural Titanium', swatchHex: '#AEA89C', imageSrc: iphone15PmImg }],
    storages: [
      { label: '256GB', priceNaira: 1_520_000 },
      { label: '512GB', priceNaira: 1_720_000 },
    ],
    defaultImage: iphone15PmImg,
  },
  {
    id: 'iphone-17',
    brand: 'Apple',
    name: 'iPhone 17',
    shortSpec: '6.3" OLED · Apple Intelligence · Dual 48MP',
    description:
      'Balanced everyday flagship with bright OLED screen, crisp dual cameras, long battery stamina, and full iOS longevity.',
    group: 'phone',
    condition: 'brand-new',
    conditionLabel: 'Brand New',
    simInfo: 'Factory Unlocked',
    swapEligible: true,
    highlights: [
      'Factory sealed authentic unit',
      'Clean IMEI verified (*#06#)',
      'Fast USB-C charging support',
      'Swap eligible',
    ],
    finishes: [
      { name: 'Ultramarine', swatchHex: '#5D77C9', imageSrc: iphone17Img },
      { name: 'Black', swatchHex: '#2E3035', imageSrc: iphone18ProBlackImg },
    ],
    storages: [
      { label: '128GB', priceNaira: 1_490_000 },
      { label: '256GB', priceNaira: 1_620_000 },
    ],
    defaultImage: iphone17Img,
  },
  {
    id: 'iphone-14-pro-max-uk',
    brand: 'Apple',
    name: 'iPhone 14 Pro Max',
    shortSpec: 'Grade A · Dynamic Island · 48MP Main',
    description:
      'Clean foreign-used Pro Max with Dynamic Island, stainless-steel frame, smooth 120Hz ProMotion display, and inspected cameras.',
    group: 'phone',
    condition: 'uk-used-a',
    conditionLabel: 'UK Used · Grade A',
    batteryHealth: '89% BH',
    simInfo: 'Factory Unlocked',
    swapEligible: true,
    highlights: [
      'Verified 89% Battery Health',
      'Face ID & True Tone working',
      'Clean body & cameras',
      'Live video sent before pay',
    ],
    finishes: [{ name: 'Deep Purple', swatchHex: '#5B4B6B', imageSrc: iphone14PmImg }],
    storages: [
      { label: '128GB', priceNaira: 1_120_000 },
      { label: '256GB', priceNaira: 1_220_000 },
    ],
    defaultImage: iphone14PmImg,
  },
  {
    id: 'iphone-13-pro-max-uk',
    brand: 'Apple',
    name: 'iPhone 13 Pro Max',
    shortSpec: 'Grade A · 120Hz ProMotion · Value Flagship',
    description:
      'Still one of Nigeria’s smartest UK-used upgrades — legendary battery stamina, smooth 120Hz screen, and strong triple cameras under ₦1M.',
    group: 'phone',
    condition: 'uk-used-a',
    conditionLabel: 'UK Used · Grade A',
    batteryHealth: '88% BH',
    simInfo: 'Factory Unlocked',
    swapEligible: true,
    featured: true,
    indicativeSwapOffsetNaira: 430_000,
    highlights: [
      'Verified 88% Battery Health',
      'Face ID & True Tone working',
      'No screen warning / original parts',
      '*#06# IMEI check ready',
    ],
    finishes: [{ name: 'Sierra Blue', swatchHex: '#7A9CB8', imageSrc: iphone13PmImg }],
    storages: [
      { label: '128GB', priceNaira: 790_000 },
      { label: '256GB', priceNaira: 860_000 },
    ],
    defaultImage: iphone13PmImg,
  },
  {
    id: 'samsung-s24-ultra-uk',
    brand: 'Samsung',
    name: 'Galaxy S24 Ultra',
    shortSpec: 'Grade A+ · Titanium · S Pen Included',
    description:
      'Clean UK-used flagship delivering Galaxy AI tools, 200MP camera versatility, flat anti-glare OLED, and dependable all-day battery.',
    group: 'phone',
    condition: 'uk-used-a-plus',
    conditionLabel: 'UK Used · Grade A+',
    simInfo: 'Factory Unlocked',
    swapEligible: true,
    highlights: [
      'Original S Pen verified',
      'Clean screen — zero burn-in',
      'Biometrics & cameras tested',
      'Live WhatsApp video ready',
    ],
    finishes: [{ name: 'Titanium Amber', swatchHex: '#D9C58B', imageSrc: samsungS24UltraImg }],
    storages: [
      { label: '256GB', priceNaira: 890_000 },
      { label: '512GB', priceNaira: 1_020_000 },
    ],
    defaultImage: samsungS24UltraImg,
  },
  {
    id: 'google-pixel-9',
    brand: 'Google',
    name: 'Google Pixel 9',
    shortSpec: 'Grade A+ · Tensor G4 · Pure Android & AI',
    description:
      'Beloved by photographers for effortless point-and-shoot detail, clean Android updates, crisp compact feel, and smart call features.',
    group: 'phone',
    condition: 'uk-used-a-plus',
    conditionLabel: 'UK Used · Grade A+',
    simInfo: 'Factory Unlocked',
    swapEligible: true,
    featured: true,
    highlights: [
      'Factory unlocked network',
      'Verified crisp display & mics',
      'Unedited 360° proof video',
      'Swap eligible',
    ],
    finishes: [{ name: 'Peony', swatchHex: '#E99EB1', imageSrc: googlePixel9Img }],
    storages: [
      { label: '128GB', priceNaira: 620_000 },
      { label: '256GB', priceNaira: 710_000 },
    ],
    defaultImage: googlePixel9Img,
  },
  {
    id: 'huawei-pura-80-pro',
    brand: 'Huawei',
    name: 'Huawei Pura 80 Pro',
    shortSpec: '512GB · Flagship XMAGE Camera · 100W Charge',
    description:
      'Distinctive flagship optics engineered for crisp night photography, generous 512GB storage, luxury glass curvature, and rapid charging.',
    group: 'phone',
    condition: 'brand-new',
    conditionLabel: 'Brand New',
    simInfo: 'Dual SIM Unlocked',
    swapEligible: true,
    highlights: [
      'Brand new sealed box',
      'Generous 512GB onboard storage',
      'Genuine IMEI verified',
      'Direct WhatsApp support',
    ],
    finishes: [{ name: 'Royal Plum', swatchHex: '#6A4C8F', imageSrc: huaweiPura80Img }],
    storages: [
      { label: '512GB', priceNaira: 895_000 },
      { label: '1TB', priceNaira: 1_050_000 },
    ],
    defaultImage: huaweiPura80Img,
  },
  {
    id: 'xiaomi-redmi-note-15',
    brand: 'Xiaomi',
    name: 'Redmi Note 15',
    shortSpec: '8GB/256GB · Bright AMOLED · Massive Battery',
    description:
      'Unbeatable everyday value pairing vivid AMOLED display clarity, responsive multitasking, stereo audio, and long weekend battery life.',
    group: 'phone',
    condition: 'brand-new',
    conditionLabel: 'Brand New',
    simInfo: 'Dual SIM 4G/5G',
    swapEligible: false,
    highlights: [
      'Factory sealed genuine unit',
      'High-capacity battery life',
      'Fast charger included in box',
      'Clean IMEI verified',
    ],
    finishes: [{ name: 'Ice Green', swatchHex: '#A7CFC4', imageSrc: xiaomiRedmiNote15Img }],
    storages: [
      { label: '128GB', priceNaira: 255_000 },
      { label: '256GB', priceNaira: 295_000 },
    ],
    defaultImage: xiaomiRedmiNote15Img,
  },
  {
    id: 'tecno-camon-40-pro',
    brand: 'Tecno',
    name: 'TECNO Camon 40 Pro',
    shortSpec: '8GB/256GB · Portrait Camera · 120Hz Display',
    description:
      'Built for sharp portraits, bright social content, sleek slim grip, and reliable daily speed tailored for Nigerian networks.',
    group: 'phone',
    condition: 'brand-new',
    conditionLabel: 'Brand New',
    simInfo: 'Dual SIM Unlocked',
    swapEligible: false,
    highlights: [
      'Factory sealed authentic unit',
      'Sharp low-light portrait camera',
      'Fast charging adapter ready',
      'Fast WhatsApp confirmation',
    ],
    finishes: [{ name: 'Emerald / Black', swatchHex: '#282A2E', imageSrc: tecnoCamon40Img }],
    storages: [{ label: '256GB', priceNaira: 385_000 }],
    defaultImage: tecnoCamon40Img,
  },
  {
    id: 'infinix-note-50-pro',
    brand: 'Infinix',
    name: 'Infinix Note 50 Pro',
    shortSpec: '8GB/256GB · All-Rounder · Fast Charge',
    description:
      'Punchy screen, bold modern finish, strong day-to-day battery endurance, and rapid top-up charging at an accessible price point.',
    group: 'phone',
    condition: 'brand-new',
    conditionLabel: 'Brand New',
    simInfo: 'Dual SIM Unlocked',
    swapEligible: false,
    highlights: [
      'Factory sealed authentic box',
      'Large bright 120Hz display',
      'Fast charge friendly',
      'Genuine IMEI verified',
    ],
    finishes: [{ name: 'Sunset Gold', swatchHex: '#DFB66E', imageSrc: infinixNote50Img }],
    storages: [{ label: '256GB', priceNaira: 285_000 }],
    defaultImage: infinixNote50Img,
  },
  {
    id: 'apple-watch-ultra-3',
    brand: 'Apple',
    name: 'Apple Watch Ultra 3',
    shortSpec: '49mm Titanium · GPS + Cellular · Multi-Day Battery',
    description:
      'Rugged flagship smartwatch built in aerospace-grade titanium with ultra-bright display, precision GPS, and durable Ocean Band comfort.',
    group: 'watch',
    condition: 'brand-new',
    conditionLabel: 'Brand New',
    swapEligible: false,
    highlights: [
      'Sealed authentic retail box',
      '49mm titanium casing',
      'Serial number verified',
      'Pair cleanly with iPhone',
    ],
    finishes: [{ name: 'Natural Titanium', swatchHex: '#C5C1B9', imageSrc: appleWatchUltraImg }],
    storages: [{ label: '49mm', priceNaira: 1_180_000 }],
    defaultImage: appleWatchUltraImg,
  },
  {
    id: 'apple-watch-series-11',
    brand: 'Apple',
    name: 'Apple Watch Series 11',
    shortSpec: '46mm · Health & Fitness · Fast Charge',
    description:
      'Sleek thin smartwatch for calls, notifications, step tracking, sleep insights, and effortless everyday Apple ecosystem pairing.',
    group: 'watch',
    condition: 'brand-new',
    conditionLabel: 'Brand New',
    swapEligible: false,
    highlights: [
      'Sealed authentic retail box',
      'Serial number verified',
      'Fast magnetic charging',
      'All-day fitness tracking',
    ],
    finishes: [{ name: 'Gold Milanese', swatchHex: '#C9AE8A', imageSrc: appleWatchSeriesImg }],
    storages: [
      { label: '42mm', priceNaira: 620_000 },
      { label: '46mm', priceNaira: 670_000 },
    ],
    defaultImage: appleWatchSeriesImg,
  },
  {
    id: 'airpods-pro-3',
    brand: 'Apple',
    name: 'AirPods Pro 3',
    shortSpec: 'Active Noise Cancellation · USB-C MagSafe Case',
    description:
      'Flagship wireless earbuds with rich spatial sound, deep active noise cancellation, clear call mics, and seamless iPhone handoff.',
    group: 'audio',
    condition: 'brand-new',
    conditionLabel: 'Brand New',
    swapEligible: false,
    highlights: [
      '100% genuine serial verified',
      'USB-C charging case',
      'Active Noise Cancellation',
      'Bundle cleanly with any phone',
    ],
    finishes: [{ name: 'White', swatchHex: '#F3F4F6', imageSrc: airpodsPro3Img }],
    storages: [{ label: 'Standard', priceNaira: 340_000 }],
    defaultImage: airpodsPro3Img,
  },
  {
    id: 'airpods-4-anc',
    brand: 'Apple',
    name: 'AirPods 4 (with ANC)',
    shortSpec: 'Open-Ear Comfort · Noise Cancellation · USB-C',
    description:
      'Ultra-compact open-ear design packing surprisingly strong Active Noise Cancellation and crisp daily voice clarity.',
    group: 'audio',
    condition: 'brand-new',
    conditionLabel: 'Brand New',
    swapEligible: false,
    highlights: [
      '100% genuine serial verified',
      'Compact USB-C case',
      'Balanced open-ear comfort',
      'Ready to bundle',
    ],
    finishes: [{ name: 'White', swatchHex: '#F3F4F6', imageSrc: airpods4Img }],
    storages: [{ label: 'ANC', priceNaira: 275_000 }],
    defaultImage: airpods4Img,
  },
  {
    id: 'apple-20w-adapter',
    brand: 'Apple',
    name: 'Apple 20W USB-C Power Adapter',
    shortSpec: 'Original Fast Charger · Safe Battery Protection',
    description:
      'Protect your iPhone battery health with a genuine Apple 20W USB-C fast charging block — avoids overheating & swollen cells.',
    group: 'accessory',
    condition: 'brand-new',
    conditionLabel: 'Brand New',
    swapEligible: false,
    highlights: [
      'Genuine original build',
      'Fast 0–50% charging in ~30m',
      'Safe voltage protection',
      'Ideal phone add-on',
    ],
    finishes: [{ name: 'White', swatchHex: '#F3F4F6', imageSrc: usbcAdapter20wImg }],
    storages: [{ label: '20W', priceNaira: 35_000 }],
    defaultImage: usbcAdapter20wImg,
  },
  {
    id: 'magsafe-clear-case',
    brand: 'Apple',
    name: 'MagSafe Clear Case',
    shortSpec: 'Crystal Anti-Yellow · Built-In Magnet Ring',
    description:
      'Show off your iPhone finish while protecting camera bezels and corners with strong MagSafe magnetic alignment.',
    group: 'accessory',
    condition: 'brand-new',
    conditionLabel: 'Brand New',
    swapEligible: false,
    highlights: [
      'Snaps cleanly with MagSafe',
      'Raised camera ring guard',
      'Available for Pro & Pro Max',
      'Ask your model on WhatsApp',
    ],
    finishes: [{ name: 'Clear', swatchHex: '#E5EAF2', imageSrc: magsafeCaseImg }],
    storages: [{ label: 'iPhone Fit', priceNaira: 28_000 }],
    defaultImage: magsafeCaseImg,
  },
  {
    id: 'usbc-braided-cable',
    brand: 'Apple',
    name: 'Braided USB-C Charge Cable (2m)',
    shortSpec: 'Woven Durability · Fast Data & Power',
    description:
      'Tangle-resistant woven USB-C cable built to survive everyday bag carry, desk charging, and bedside reach.',
    group: 'accessory',
    condition: 'brand-new',
    conditionLabel: 'Brand New',
    swapEligible: false,
    highlights: [
      'Durable braided jacket',
      'Extended 2m reach',
      'Works with iPhone & Android',
      'Original tested quality',
    ],
    finishes: [{ name: 'Woven White', swatchHex: '#ECEEF2', imageSrc: usbcCable2mImg }],
    storages: [{ label: '2m', priceNaira: 25_000 }],
    defaultImage: usbcCable2mImg,
  },
] as const;

export const UPGRADE_TARGETS: readonly Product[] = PRODUCTS.filter(
  (p) => p.group === 'phone' && p.swapEligible,
);

export const ECOSYSTEM_ITEMS: readonly Product[] = PRODUCTS.filter(
  (p) => p.group === 'watch' || p.group === 'audio' || p.group === 'accessory',
);

export const ACCESSORY_ADD_ONS: readonly Product[] = PRODUCTS.filter(
  (p) => p.group === 'accessory',
);
