export interface SwapDevice {
  id: string;
  label: string;
  brand: 'Apple' | 'Samsung' | 'Google';
  baseValueNaira: number;
  storages: ReadonlyArray<{ label: string; deltaNaira: number }>;
}

export interface SwapCondition {
  id: 'clean' | 'good' | 'fair';
  label: string;
  description: string;
  multiplierPercent: number; // integer percent to avoid floats (e.g. 100, 86, 70)
}

export const SWAP_CONDITIONS: readonly SwapCondition[] = [
  {
    id: 'clean',
    label: 'Clean (Grade A+)',
    description: 'Zero cracks, never repaired, Face ID / biometrics OK, 88%+ battery health.',
    multiplierPercent: 100,
  },
  {
    id: 'good',
    label: 'Good (Normal Wear)',
    description: 'Minor bezel signs, fully working screen & cameras, 80–87% battery health.',
    multiplierPercent: 86,
  },
  {
    id: 'fair',
    label: 'Fair (Needs Service)',
    description: 'Visible scuffs or battery under 80% — still powers on cleanly.',
    multiplierPercent: 68,
  },
] as const;

export const SWAP_IN_DEVICES: readonly SwapDevice[] = [
  {
    id: 'ip-16-pm',
    label: 'iPhone 16 Pro Max',
    brand: 'Apple',
    baseValueNaira: 1_550_000,
    storages: [
      { label: '256GB', deltaNaira: 0 },
      { label: '512GB', deltaNaira: 160_000 },
      { label: '1TB', deltaNaira: 300_000 },
    ],
  },
  {
    id: 'ip-15-pm',
    label: 'iPhone 15 Pro Max',
    brand: 'Apple',
    baseValueNaira: 1_200_000,
    storages: [
      { label: '256GB', deltaNaira: 0 },
      { label: '512GB', deltaNaira: 120_000 },
      { label: '1TB', deltaNaira: 220_000 },
    ],
  },
  {
    id: 'ip-14-pm',
    label: 'iPhone 14 Pro Max',
    brand: 'Apple',
    baseValueNaira: 920_000,
    storages: [
      { label: '128GB', deltaNaira: -70_000 },
      { label: '256GB', deltaNaira: 0 },
      { label: '512GB', deltaNaira: 90_000 },
    ],
  },
  {
    id: 'ip-13-pm',
    label: 'iPhone 13 Pro Max',
    brand: 'Apple',
    baseValueNaira: 680_000,
    storages: [
      { label: '128GB', deltaNaira: -60_000 },
      { label: '256GB', deltaNaira: 0 },
      { label: '512GB', deltaNaira: 65_000 },
    ],
  },
  {
    id: 'ip-13',
    label: 'iPhone 13',
    brand: 'Apple',
    baseValueNaira: 430_000,
    storages: [
      { label: '128GB', deltaNaira: 0 },
      { label: '256GB', deltaNaira: 55_000 },
    ],
  },
  {
    id: 'ip-12-pm',
    label: 'iPhone 12 Pro Max',
    brand: 'Apple',
    baseValueNaira: 490_000,
    storages: [
      { label: '128GB', deltaNaira: 0 },
      { label: '256GB', deltaNaira: 55_000 },
    ],
  },
  {
    id: 'ip-11',
    label: 'iPhone 11',
    brand: 'Apple',
    baseValueNaira: 220_000,
    storages: [
      { label: '64GB', deltaNaira: -30_000 },
      { label: '128GB', deltaNaira: 0 },
    ],
  },
  {
    id: 's24-ultra',
    label: 'Samsung Galaxy S24 Ultra',
    brand: 'Samsung',
    baseValueNaira: 720_000,
    storages: [
      { label: '256GB', deltaNaira: 0 },
      { label: '512GB', deltaNaira: 85_000 },
    ],
  },
  {
    id: 's23-ultra',
    label: 'Samsung Galaxy S23 Ultra',
    brand: 'Samsung',
    baseValueNaira: 520_000,
    storages: [
      { label: '256GB', deltaNaira: 0 },
      { label: '512GB', deltaNaira: 60_000 },
    ],
  },
  {
    id: 'pixel-8',
    label: 'Google Pixel 8',
    brand: 'Google',
    baseValueNaira: 310_000,
    storages: [
      { label: '128GB', deltaNaira: 0 },
      { label: '256GB', deltaNaira: 45_000 },
    ],
  },
] as const;

export function calculateIndicativeTradeIn(
  device: SwapDevice,
  storageLabel: string,
  condition: SwapCondition,
): number {
  const storage = device.storages.find((s) => s.label === storageLabel) ?? device.storages[0];
  const raw = device.baseValueNaira + storage.deltaNaira;
  const adjusted = Math.round((raw * condition.multiplierPercent) / 100);
  // Round cleanly to nearest ₦5,000 for realistic retail presentation
  return Math.max(0, Math.round(adjusted / 5_000) * 5_000);
}
