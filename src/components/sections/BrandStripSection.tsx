import { BrandMark } from '@/components/shared/BrandMark';
import { type BrandName, SUPPORTED_BRANDS } from '@/config/store';
import { cn } from '@/lib/utils';

interface BrandStripSectionProps {
  activeBrand: BrandName | 'all';
  onSelectBrand: (brand: BrandName | 'all') => void;
}

export function BrandStripSection({ activeBrand, onSelectBrand }: BrandStripSectionProps) {
  function handlePick(brand: BrandName | 'all') {
    onSelectBrand(brand);
    const el = document.getElementById('catalog');
    if (el && typeof el.scrollIntoView === 'function') {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <section
      aria-label="Filter by smartphone brand"
      className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8"
    >
      <div className="border-border rounded-2xl border bg-white px-4 py-4 sm:px-6">
        <div className="mb-3 flex items-center justify-between gap-2">
          <p className="text-muted text-xs font-bold tracking-[0.12em] uppercase">
            Shop all 7 brands
          </p>
          {activeBrand !== 'all' ? (
            <button
              type="button"
              onClick={() => handlePick('all')}
              className="text-brand-blue hover:text-brand-blue-dark text-xs font-semibold"
            >
              Clear filter
            </button>
          ) : (
            <span className="text-muted text-xs">Tap a brand to filter</span>
          )}
        </div>

        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 sm:grid sm:grid-cols-4 lg:grid-cols-7">
          {SUPPORTED_BRANDS.map((brand) => {
            const isActive = activeBrand === brand;
            return (
              <button
                key={brand}
                type="button"
                onClick={() => handlePick(isActive ? 'all' : brand)}
                aria-pressed={isActive}
                className={cn(
                  'group inline-flex min-h-12 shrink-0 items-center justify-center rounded-xl border px-4 py-2.5 transition',
                  isActive
                    ? 'border-brand-blue bg-new-bg shadow-xs'
                    : 'border-border bg-canvas/70 hover:border-brand-blue/50 hover:bg-white',
                )}
              >
                <BrandMark brand={brand} active={isActive} />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
