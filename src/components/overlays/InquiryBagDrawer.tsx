import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { PriceText } from '@/components/shared/PriceText';
import { WhatsAppIcon } from '@/components/shared/WhatsAppIcon';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { STORE_INFO } from '@/config/store';
import { sumBagTotal } from '@/lib/money';
import { buildBagOrderUrl } from '@/lib/whatsapp';
import type { BagItem, Product } from '@/types/product';

interface InquiryBagDrawerProps {
  open: boolean;
  items: readonly BagItem[];
  suggestedAddOns: readonly Product[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onClear: () => void;
  onAddSuggestion: (product: Product) => void;
}

export function InquiryBagDrawer({
  open,
  items,
  suggestedAddOns,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
  onAddSuggestion,
}: InquiryBagDrawerProps) {
  const total = sumBagTotal(items);
  const waUrl = buildBagOrderUrl(items, total);
  const missingAddOns = suggestedAddOns.filter((sug) => !items.some((i) => i.productId === sug.id));

  return (
    <Dialog open={open} onOpenChange={(next) => (!next ? onClose() : undefined)}>
      <DialogContent
        title="Inquiry Bag"
        description="Bundle phones and accessories and send one itemized order message on WhatsApp."
        side="right"
      >
        <div className="flex h-full flex-col">
          <div className="border-border border-b px-6 py-5 pr-16">
            <h2 className="font-display text-ink text-xl font-extrabold">Inquiry Bag</h2>
            <p className="text-muted text-xs">
              Send one clean itemized message to {STORE_INFO.phoneDisplayIntl} on WhatsApp.
            </p>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-5">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <span className="bg-surface text-brand-navy inline-flex h-14 w-14 items-center justify-center rounded-2xl">
                  <ShoppingBag className="h-6 w-6" aria-hidden="true" />
                </span>
                <p className="font-display text-ink mt-4 text-base font-bold">
                  Your inquiry bag is empty
                </p>
                <p className="text-muted mt-1 max-w-xs text-sm">
                  Tap + on any phone, Watch, AirPods, or charger to build a combined WhatsApp order.
                </p>
              </div>
            ) : (
              <ul className="space-y-3">
                {items.map((item) => (
                  <li
                    key={item.key}
                    className="border-border bg-canvas/60 flex gap-3 rounded-2xl border p-3"
                  >
                    <img
                      src={item.imageSrc}
                      alt={item.name}
                      className="h-18 w-16 shrink-0 rounded-xl bg-white object-contain p-1.5"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-ink truncate text-sm font-bold">
                        {item.name}
                      </p>
                      <p className="text-muted text-xs">
                        {item.storageLabel} · {item.colorName}
                      </p>
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <PriceText
                          amountNaira={item.unitPriceNaira * item.quantity}
                          className="text-navy-deep text-sm"
                        />
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="border-border-strong text-ink hover:bg-surface inline-flex h-8 w-8 items-center justify-center rounded-full border bg-white"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span className="tabular-money w-6 text-center text-xs font-bold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="border-border-strong text-ink hover:bg-surface inline-flex h-8 w-8 items-center justify-center rounded-full border bg-white"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onRemove(item.key)}
                            aria-label={`Remove ${item.name}`}
                            className="text-muted ml-1 inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-red-50 hover:text-red-700"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            {missingAddOns.length > 0 ? (
              <div className="border-border mt-6 border-t pt-5">
                <p className="text-muted text-xs font-bold tracking-[0.08em] uppercase">
                  Popular add-ons
                </p>
                <div className="mt-2.5 space-y-2">
                  {missingAddOns.slice(0, 2).map((sug) => (
                    <div
                      key={sug.id}
                      className="border-border flex items-center justify-between gap-3 rounded-xl border bg-white p-2.5"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <img
                          src={sug.defaultImage}
                          alt={sug.name}
                          className="bg-canvas h-10 w-10 shrink-0 rounded-lg object-contain p-1"
                        />
                        <div className="min-w-0">
                          <p className="text-ink truncate text-xs font-bold">{sug.name}</p>
                          <PriceText
                            amountNaira={sug.storages[0].priceNaira}
                            className="text-muted text-xs"
                          />
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onAddSuggestion(sug)}
                        className="bg-surface text-brand-navy hover:bg-new-bg inline-flex min-h-9 shrink-0 items-center gap-1 rounded-full px-3 text-xs font-semibold"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        Add
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          {items.length > 0 ? (
            <div className="border-border bg-canvas/80 border-t px-6 py-5">
              <div className="flex items-baseline justify-between">
                <span className="text-muted text-sm font-medium">Indicative total</span>
                <PriceText amountNaira={total} className="text-navy-deep text-2xl" />
              </div>
              <p className="text-muted mt-1 text-[11px]">
                No payment is charged here — live price &amp; availability confirmed on WhatsApp.
              </p>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-whatsapp hover:bg-whatsapp-hover mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold text-white transition"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Send Order on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={onClear}
                className="text-muted hover:text-ink mt-2 min-h-10 w-full text-xs font-semibold"
              >
                Clear inquiry bag
              </button>
            </div>
          ) : null}
        </div>
      </DialogContent>
    </Dialog>
  );
}
