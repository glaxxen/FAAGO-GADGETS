import { Plus } from 'lucide-react';
import { PriceText } from '@/components/shared/PriceText';
import type { Product } from '@/types/product';

interface AccessoriesSectionProps {
  items: readonly Product[];
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export function AccessoriesSection({
  items,
  onSelectProduct,
  onQuickAdd,
}: AccessoriesSectionProps) {
  const wearablesAudio = items.filter((i) => i.group === 'watch' || i.group === 'audio');
  const powerGear = items.filter((i) => i.group === 'accessory');

  return (
    <section id="accessories" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="type-section-title text-ink font-extrabold">
            Complete the setup.{' '}
            <span className="text-muted">Watches, audio &amp; accessories.</span>
          </h2>
          <p className="text-muted mt-1 text-sm">
            Bundle original chargers, MagSafe cases, cables, AirPods, or Apple Watch straight into
            one WhatsApp inquiry.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {wearablesAudio.map((item) => (
          <div
            key={item.id}
            className="border-border hover:border-border-strong flex flex-col rounded-2xl border bg-white p-4 shadow-[var(--shadow-card)] transition"
          >
            <button
              type="button"
              onClick={() => onSelectProduct(item)}
              className="border-border/50 flex aspect-square items-center justify-center rounded-xl border bg-white p-5"
            >
              <img
                src={item.defaultImage}
                alt={item.name}
                loading="lazy"
                className="max-h-full max-w-full object-contain transition-transform duration-300 hover:scale-[1.04]"
              />
            </button>
            <div className="mt-3.5 flex flex-1 flex-col">
              <span className="text-muted text-[11px] font-bold tracking-[0.1em] uppercase">
                {item.brand} · {item.group}
              </span>
              <h3 className="font-display text-ink mt-1 text-base font-bold">{item.name}</h3>
              <p className="text-muted mt-0.5 text-xs">{item.shortSpec}</p>
              <div className="mt-auto flex items-center justify-between gap-2 pt-3">
                <PriceText
                  amountNaira={item.storages[0].priceNaira}
                  className="text-ink text-base"
                />
                <button
                  type="button"
                  onClick={() => onQuickAdd(item)}
                  aria-label={`Add ${item.name} to inquiry bag`}
                  className="border-border-strong text-ink hover:border-brand-navy hover:bg-surface inline-flex min-h-10 items-center gap-1 rounded-full border bg-white px-3 text-xs font-semibold transition"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        {powerGear.map((item) => (
          <div
            key={item.id}
            className="border-border hover:border-border-strong flex items-center gap-4 rounded-2xl border bg-white p-4 shadow-[var(--shadow-card)] transition"
          >
            <button
              type="button"
              onClick={() => onSelectProduct(item)}
              className="border-border/50 flex h-24 w-24 shrink-0 items-center justify-center rounded-xl border bg-white p-2.5"
            >
              <img
                src={item.defaultImage}
                alt={item.name}
                loading="lazy"
                className="max-h-full max-w-full object-contain"
              />
            </button>
            <div className="min-w-0 flex-1">
              <span className="text-muted text-[10px] font-bold tracking-[0.1em] uppercase">
                Accessory
              </span>
              <h3 className="font-display text-ink mt-0.5 truncate text-sm font-bold">
                {item.name}
              </h3>
              <p className="text-muted mt-0.5 line-clamp-1 text-xs">{item.shortSpec}</p>
              <div className="mt-2.5 flex items-center justify-between gap-2">
                <PriceText amountNaira={item.storages[0].priceNaira} className="text-ink text-sm" />
                <button
                  type="button"
                  onClick={() => onQuickAdd(item)}
                  aria-label={`Add ${item.name} to inquiry bag`}
                  className="border-border-strong text-ink hover:border-brand-navy hover:bg-surface inline-flex min-h-9 items-center gap-1 rounded-full border bg-white px-3 text-xs font-semibold transition"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
