import {
  BatteryCharging,
  MessageCircleQuestion,
  Plus,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import { useMemo } from 'react';
import { ConditionBadge } from '@/components/shared/ConditionBadge';
import { PriceText } from '@/components/shared/PriceText';
import { WhatsAppIcon } from '@/components/shared/WhatsAppIcon';
import { type BrandName, CATEGORY_TABS, type CategoryFilter, STORE_INFO } from '@/config/store';
import { formatCompactNaira } from '@/lib/money';
import { cn } from '@/lib/utils';
import { buildGeneralChatUrl, buildProductOrderUrl } from '@/lib/whatsapp';
import type { Product } from '@/types/product';

export type SortOption = 'featured' | 'price-asc' | 'price-desc';

interface CatalogSectionProps {
  products: readonly Product[];
  activeCategory: CategoryFilter;
  activeBrand: BrandName | 'all';
  searchQuery: string;
  sortBy: SortOption;
  onSelectCategory: (cat: CategoryFilter) => void;
  onClearBrand: () => void;
  onSearchChange: (q: string) => void;
  onSortChange: (sort: SortOption) => void;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export function CatalogSection({
  products,
  activeCategory,
  activeBrand,
  searchQuery,
  sortBy,
  onSelectCategory,
  onClearBrand,
  onSearchChange,
  onSortChange,
  onSelectProduct,
  onQuickAdd,
}: CatalogSectionProps) {
  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      if (activeBrand !== 'all' && p.brand !== activeBrand) return false;
      // Default "All Gadgets" view shows phones cleanly (4x4 w/ request card) while ecosystem lives below & inside its own tabs
      if (activeCategory === 'all' && activeBrand === 'all' && !q && p.group !== 'phone')
        return false;
      if (activeCategory === 'brand-new' && !(p.group === 'phone' && p.condition === 'brand-new'))
        return false;
      if (activeCategory === 'uk-used' && !(p.group === 'phone' && p.condition !== 'brand-new'))
        return false;
      if (activeCategory === 'swap-eligible' && !p.swapEligible) return false;
      if (activeCategory === 'wearables-audio' && p.group !== 'watch' && p.group !== 'audio')
        return false;
      if (activeCategory === 'accessories' && p.group !== 'accessory') return false;
      if (q) {
        const hay = `${p.brand} ${p.name} ${p.shortSpec} ${p.conditionLabel}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.storages[0].priceNaira - b.storages[0].priceNaira);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.storages[0].priceNaira - a.storages[0].priceNaira);
    }
    return [...list].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }, [products, activeBrand, activeCategory, searchQuery, sortBy]);

  return (
    <section id="catalog" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="type-section-title text-ink font-extrabold">
            All models. <span className="text-muted">Take your pick.</span>
          </h2>
          <p className="text-muted mt-1.5 text-sm">
            Indicative December {STORE_INFO.year} prices in Naira — confirm live daily stock &amp;
            FX rate on WhatsApp.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative min-w-0 flex-1 sm:w-64 sm:flex-initial">
            <Search
              className="text-muted pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search iPhone, S25, Tecno…"
              aria-label="Search catalog"
              className="border-border-strong text-ink placeholder:text-muted/80 focus:border-brand-blue min-h-11 w-full rounded-full border bg-white pr-4 pl-10 text-base focus:outline-none sm:text-sm"
            />
          </div>

          <div className="relative inline-flex items-center">
            <SlidersHorizontal
              className="text-muted pointer-events-none absolute left-3.5 h-4 w-4"
              aria-hidden="true"
            />
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              aria-label="Sort gadgets"
              className="border-border-strong text-ink focus:border-brand-blue min-h-11 appearance-none rounded-full border bg-white pr-8 pl-9 text-base font-medium focus:outline-none sm:text-sm"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low–High</option>
              <option value="price-desc">Price: High–Low</option>
            </select>
          </div>
        </div>
      </div>

      <div className="no-scrollbar mt-5 flex items-center gap-2 overflow-x-auto pb-1">
        {CATEGORY_TABS.map((tab) => {
          const active = activeCategory === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectCategory(tab.id)}
              aria-pressed={active}
              className={cn(
                'min-h-11 shrink-0 rounded-full border px-4 text-sm font-semibold transition',
                active
                  ? 'border-navy-deep bg-navy-deep text-white'
                  : 'border-border text-ink/85 hover:border-brand-navy hover:text-brand-navy bg-white',
              )}
            >
              {tab.label}
            </button>
          );
        })}

        {activeBrand !== 'all' ? (
          <button
            type="button"
            onClick={onClearBrand}
            className="border-brand-blue bg-new-bg text-brand-navy min-h-11 shrink-0 rounded-full border px-4 text-sm font-semibold"
          >
            {activeBrand} ×
          </button>
        ) : null}
      </div>

      {filtered.length === 0 ? (
        <div className="border-border mt-8 rounded-3xl border bg-white px-6 py-14 text-center">
          <p className="font-display text-ink text-lg font-bold">No matching gadgets found</p>
          <p className="text-muted mt-1.5 text-sm">
            Try clearing your filter or ask us directly on WhatsApp — we source stock daily.
          </p>
          <div className="mt-5 flex justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                onSelectCategory('all');
                onClearBrand();
                onSearchChange('');
              }}
              className="bg-navy-deep min-h-11 rounded-full px-5 text-sm font-semibold text-white"
            >
              Reset filters
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => {
            const baseStorage = product.storages[0];
            const firstFinish = product.finishes[0];
            const waUrl = buildProductOrderUrl({
              name: product.name,
              conditionLabel: product.conditionLabel,
              storageLabel: baseStorage.label,
              colorName: firstFinish?.name,
              priceNaira: baseStorage.priceNaira,
              batteryHealth: product.batteryHealth,
            });

            return (
              <article
                key={product.id}
                className="group border-border hover:border-border-strong flex flex-col overflow-hidden rounded-[22px] border bg-white shadow-[var(--shadow-card)] transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)]"
              >
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="border-border/60 focus-visible:outline-brand-blue relative flex aspect-[4/4.1] w-full items-center justify-center border-b bg-white p-6 text-left focus-visible:outline-2"
                >
                  <img
                    src={product.defaultImage}
                    alt={`${product.name} in ${firstFinish?.name ?? 'studio finish'}`}
                    loading="lazy"
                    className="h-full max-h-56 w-auto max-w-full rounded-xl object-contain transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                  <div className="absolute top-3.5 right-3.5 left-3.5 flex items-center justify-between gap-2">
                    <ConditionBadge tier={product.condition} />
                    {product.batteryHealth ? (
                      <span className="border-border text-ink tabular-money inline-flex items-center gap-1 rounded-full border bg-white/95 px-2.5 py-1 text-[11px] font-bold shadow-xs">
                        <BatteryCharging className="text-used-fg h-3.5 w-3.5" aria-hidden="true" />
                        {product.batteryHealth}
                      </span>
                    ) : null}
                  </div>
                </button>

                <div className="flex flex-1 flex-col p-4 pt-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-muted text-[11px] font-bold tracking-[0.1em] uppercase">
                      {product.brand}
                    </span>
                    <div className="flex items-center gap-1.5" aria-label="Available finishes">
                      {product.finishes.map((finish) => (
                        <span
                          key={finish.name}
                          title={finish.name}
                          className="border-ink/20 h-3 w-3 rounded-full border"
                          style={{ backgroundColor: finish.swatchHex }}
                        />
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="mt-1.5 text-left"
                  >
                    <h3 className="font-display text-ink group-hover:text-brand-navy text-[17px] leading-snug font-extrabold">
                      {product.name}
                    </h3>
                    <p className="text-muted mt-0.5 line-clamp-1 text-xs">{product.shortSpec}</p>
                  </button>

                  <div className="mt-auto pt-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <PriceText
                        amountNaira={baseStorage.priceNaira}
                        className="text-ink text-lg"
                      />
                      <span className="text-muted text-[11px] font-semibold">
                        {baseStorage.label}
                      </span>
                    </div>

                    {product.swapEligible && product.indicativeSwapOffsetNaira ? (
                      <p className="text-brand-blue-dark mt-0.5 text-[11px] font-medium">
                        Or swap from est.{' '}
                        <span className="tabular-money font-semibold">
                          {formatCompactNaira(product.indicativeSwapOffsetNaira)}
                        </span>{' '}
                        top-up
                      </p>
                    ) : (
                      <p className="text-muted mt-0.5 text-[11px]">
                        Confirm live availability on WhatsApp
                      </p>
                    )}

                    <div className="mt-3.5 grid grid-cols-[1fr_auto_auto] gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="bg-navy-deep hover:bg-brand-navy-hover inline-flex min-h-11 items-center justify-center rounded-full px-3 text-xs font-semibold text-white transition"
                      >
                        View details
                      </button>

                      <button
                        type="button"
                        onClick={() => onQuickAdd(product)}
                        aria-label={`Add ${product.name} to inquiry bag`}
                        title="Add to Inquiry Bag"
                        className="border-border-strong text-ink hover:border-brand-blue hover:text-brand-blue inline-flex h-11 w-11 items-center justify-center rounded-full border bg-white transition"
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </button>

                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Order ${product.name} on WhatsApp`}
                        title="Order on WhatsApp"
                        className="bg-whatsapp hover:bg-whatsapp-hover inline-flex h-11 w-11 items-center justify-center rounded-full text-white transition"
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}

          {activeCategory === 'all' && activeBrand === 'all' && !searchQuery.trim() ? (
            <div className="bg-navy-deep flex flex-col justify-between rounded-[22px] p-6 text-white shadow-[var(--shadow-card)]">
              <div>
                <span className="text-gold inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/12">
                  <MessageCircleQuestion className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="text-gold mt-5 text-[11px] font-bold tracking-[0.12em] uppercase">
                  Daily Sourcing Desk
                </p>
                <h3 className="font-display mt-1.5 text-xl leading-tight font-extrabold text-white">
                  Looking for another model or storage?
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                  We source specific colors, higher storage tiers, UK-used bargains, and bulk orders
                  across all 7 brands daily.
                </p>
              </div>
              <a
                href={buildGeneralChatUrl('checking stock for a specific phone model / storage')}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gold text-ink hover:bg-gold-hover mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full px-4 text-sm font-bold transition"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Request on WhatsApp</span>
              </a>
            </div>
          ) : null}
        </div>
      )}
    </section>
  );
}
