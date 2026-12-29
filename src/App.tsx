import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { MobileActionBar } from '@/components/layout/MobileActionBar';
import { InquiryBagDrawer } from '@/components/overlays/InquiryBagDrawer';
import { ProductDetailModal } from '@/components/overlays/ProductDetailModal';
import { SearchOverlay } from '@/components/overlays/SearchOverlay';
import { AccessoriesSection } from '@/components/sections/AccessoriesSection';
import { BrandStripSection } from '@/components/sections/BrandStripSection';
import { CatalogSection, type SortOption } from '@/components/sections/CatalogSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';
import { HeroSection } from '@/components/sections/HeroSection';
import { SwapEstimatorSection } from '@/components/sections/SwapEstimatorSection';
import { TrustAndProcessSection } from '@/components/sections/TrustAndProcessSection';
import { UpgradeSpotlightSection } from '@/components/sections/UpgradeSpotlightSection';
import type { BrandName, CategoryFilter } from '@/config/store';
import { ACCESSORY_ADD_ONS, ECOSYSTEM_ITEMS, PRODUCTS, UPGRADE_TARGETS } from '@/data/catalog';
import type { BagItem, Product } from '@/types/product';

const BAG_STORAGE_KEY = 'faago_inquiry_bag_v1';

function readInitialBag(): BagItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(BAG_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as BagItem[]) : [];
  } catch {
    return [];
  }
}

export function App() {
  const [showPreviewBanner, setShowPreviewBanner] = useState(true);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [activeBrand, setActiveBrand] = useState<BrandName | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [bagItems, setBagItems] = useState<BagItem[]>(readInitialBag);

  useEffect(() => {
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore storage quota / private mode failures
    }
  }, [bagItems]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const bagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  function addItemToBag(
    product: Product,
    storageLabel: string,
    colorName: string,
    unitPriceNaira: number,
    imageSrc: string,
  ) {
    const key = `${product.id}__${storageLabel}__${colorName}`;
    setBagItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          imageSrc,
          conditionLabel: product.conditionLabel,
          storageLabel,
          colorName,
          unitPriceNaira,
          quantity: 1,
        },
      ];
    });
    toast.success(`Added ${product.name} to your inquiry bag`, {
      action: { label: 'View Bag', onClick: () => setBagOpen(true) },
    });
  }

  function quickAddProduct(product: Product) {
    const s = product.storages[0];
    const f = product.finishes[0];
    addItemToBag(
      product,
      s.label,
      f?.name ?? 'Standard',
      s.priceNaira,
      f?.imageSrc ?? product.defaultImage,
    );
  }

  function updateBagQty(key: string, delta: number) {
    setBagItems((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0),
    );
  }

  function removeBagItem(key: string) {
    setBagItems((prev) => prev.filter((item) => item.key !== key));
  }

  return (
    <div className="bg-canvas text-ink min-h-dvh">
      <a
        href="#catalog"
        className="focus:bg-navy-deep sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to catalog
      </a>

      <Header
        bagCount={bagCount}
        showPreviewBanner={showPreviewBanner}
        onDismissPreview={() => setShowPreviewBanner(false)}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenBag={() => setBagOpen(true)}
      />

      <main>
        <HeroSection />
        <BrandStripSection activeBrand={activeBrand} onSelectBrand={setActiveBrand} />
        <CatalogSection
          products={PRODUCTS}
          activeCategory={activeCategory}
          activeBrand={activeBrand}
          searchQuery={searchQuery}
          sortBy={sortBy}
          onSelectCategory={setActiveCategory}
          onClearBrand={() => setActiveBrand('all')}
          onSearchChange={setSearchQuery}
          onSortChange={setSortBy}
          onSelectProduct={setSelectedProduct}
          onQuickAdd={quickAddProduct}
        />
        <SwapEstimatorSection upgradeTargets={UPGRADE_TARGETS} />
        <UpgradeSpotlightSection />
        <AccessoriesSection
          items={ECOSYSTEM_ITEMS}
          onSelectProduct={setSelectedProduct}
          onQuickAdd={quickAddProduct}
        />
        <TrustAndProcessSection />
        <FaqSection />
        <FinalCtaSection />
      </main>

      <Footer />

      <MobileActionBar bagCount={bagCount} onOpenBag={() => setBagOpen(true)} />

      <ProductDetailModal
        key={selectedProduct?.id ?? 'closed'}
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={addItemToBag}
      />

      <InquiryBagDrawer
        open={bagOpen}
        items={bagItems}
        suggestedAddOns={ACCESSORY_ADD_ONS}
        onClose={() => setBagOpen(false)}
        onUpdateQty={updateBagQty}
        onRemove={removeBagItem}
        onClear={() => setBagItems([])}
        onAddSuggestion={quickAddProduct}
      />

      <SearchOverlay
        open={searchOpen}
        products={PRODUCTS}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={setSelectedProduct}
      />
    </div>
  );
}
