import type { BrandName } from '@/config/store';
import type { ConditionTier } from '@/components/shared/ConditionBadge';

export type ProductGroup = 'phone' | 'watch' | 'audio' | 'accessory';

export interface ProductFinish {
  name: string;
  swatchHex: string;
  imageSrc: string;
}

export interface StorageOption {
  label: string;
  priceNaira: number;
}

export interface Product {
  id: string;
  brand: BrandName;
  name: string;
  shortSpec: string;
  description: string;
  group: ProductGroup;
  condition: ConditionTier;
  conditionLabel: string;
  batteryHealth?: string;
  simInfo?: string;
  swapEligible: boolean;
  featured?: boolean;
  highlights: readonly string[];
  finishes: readonly ProductFinish[];
  storages: readonly StorageOption[];
  defaultImage: string;
  indicativeSwapOffsetNaira?: number;
}

export interface BagItem {
  key: string;
  productId: string;
  name: string;
  imageSrc: string;
  conditionLabel: string;
  storageLabel: string;
  colorName: string;
  unitPriceNaira: number;
  quantity: number;
}
