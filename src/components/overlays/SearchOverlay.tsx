import { ArrowRight, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { PriceText } from '@/components/shared/PriceText';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import type { Product } from '@/types/product';

interface SearchOverlayProps {
  open: boolean;
  products: readonly Product[];
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export function SearchOverlay({ open, products, onClose, onSelectProduct }: SearchOverlayProps) {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 6);
    return products
      .filter((p) =>
        `${p.brand} ${p.name} ${p.shortSpec} ${p.conditionLabel}`.toLowerCase().includes(q),
      )
      .slice(0, 8);
  }, [products, query]);

  return (
    <Dialog open={open} onOpenChange={(next) => (!next ? onClose() : undefined)}>
      <DialogContent
        title="Search gadgets"
        description="Find any phone, watch, audio, or accessory."
        className="max-w-xl p-0"
      >
        <div className="border-border flex items-center gap-3 border-b px-5 py-4 pr-16">
          <Search className="text-muted h-5 w-5 shrink-0" aria-hidden="true" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search iPhone 18, Duo, Samsung, Tecno, AirPods…"
            aria-label="Search gadgets"
            className="text-ink placeholder:text-muted/80 w-full bg-transparent text-base focus:outline-none"
          />
        </div>

        <ul className="divide-border max-h-96 divide-y overflow-y-auto px-3 py-2">
          {results.length === 0 ? (
            <li className="text-muted px-3 py-10 text-center text-sm">
              No devices match “{query}”.
            </li>
          ) : (
            results.map((p) => (
              <li key={p.id}>
                <button
                  type="button"
                  onClick={() => {
                    onSelectProduct(p);
                    onClose();
                  }}
                  className="hover:bg-surface flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition"
                >
                  <img
                    src={p.defaultImage}
                    alt={p.name}
                    className="h-12 w-12 shrink-0 rounded-lg bg-[#F8FAFD] object-contain p-1"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-ink truncate text-sm font-bold">{p.name}</p>
                    <p className="text-muted truncate text-xs">
                      {p.brand} · {p.conditionLabel}
                    </p>
                  </div>
                  <PriceText
                    amountNaira={p.storages[0].priceNaira}
                    className="text-navy-deep text-sm"
                  />
                  <ArrowRight className="text-muted h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </li>
            ))
          )}
        </ul>
      </DialogContent>
    </Dialog>
  );
}
