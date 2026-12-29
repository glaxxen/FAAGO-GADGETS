import { BatteryCharging, CheckCircle2, ShieldCheck, ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import { ConditionBadge } from '@/components/shared/ConditionBadge';
import { PriceText } from '@/components/shared/PriceText';
import { WhatsAppIcon } from '@/components/shared/WhatsAppIcon';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { buildProductOrderUrl } from '@/lib/whatsapp';
import type { Product } from '@/types/product';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToBag: (
    product: Product,
    storageLabel: string,
    colorName: string,
    unitPriceNaira: number,
    imageSrc: string,
  ) => void;
}

export function ProductDetailModal({ product, onClose, onAddToBag }: ProductDetailModalProps) {
  const [finishIdx, setFinishIdx] = useState(0);
  const [storageIdx, setStorageIdx] = useState(0);
  const [requestProof, setRequestProof] = useState(true);

  if (!product) return null;

  const finish = product.finishes[finishIdx] ?? product.finishes[0];
  const storage = product.storages[storageIdx] ?? product.storages[0];
  const previewImg = finish?.imageSrc || product.defaultImage;

  const waUrl = buildProductOrderUrl({
    name: product.name,
    conditionLabel: product.conditionLabel,
    storageLabel: storage.label,
    colorName: finish?.name,
    priceNaira: storage.priceNaira,
    batteryHealth: product.batteryHealth,
    requestLiveProof: requestProof,
  });

  return (
    <Dialog open={Boolean(product)} onOpenChange={(open) => (!open ? onClose() : undefined)}>
      <DialogContent title={product.name} description={product.description} className="p-0">
        <div className="grid md:grid-cols-12">
          <div className="border-border/70 flex flex-col items-center justify-center border-b bg-white p-8 md:col-span-5 md:border-r md:border-b-0">
            <img
              src={previewImg}
              alt={`${product.name} in ${finish?.name ?? 'studio finish'}`}
              className="max-h-72 w-auto rounded-2xl object-contain md:max-h-88"
            />
            {product.batteryHealth ? (
              <span className="border-border text-ink tabular-money mt-4 inline-flex items-center gap-1.5 rounded-full border bg-white px-3 py-1.5 text-xs font-bold">
                <BatteryCharging className="text-used-fg h-4 w-4" aria-hidden="true" />
                Battery Health: {product.batteryHealth}
              </span>
            ) : null}
          </div>

          <div className="flex flex-col p-6 pr-12 sm:p-7 sm:pr-14 md:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-muted text-xs font-bold tracking-[0.12em] uppercase">
                {product.brand}
              </span>
              <ConditionBadge tier={product.condition} />
            </div>

            <h2 className="font-display text-ink mt-2 text-2xl font-extrabold sm:text-[26px]">
              {product.name}
            </h2>
            <p className="text-muted mt-1.5 text-sm leading-relaxed">{product.description}</p>

            <div className="mt-4 flex items-baseline gap-2.5">
              <PriceText amountNaira={storage.priceNaira} className="text-navy-deep text-3xl" />
              <span className="text-muted text-xs font-medium">Indicative NGN price</span>
            </div>

            {product.finishes.length > 0 ? (
              <div className="mt-5">
                <p className="text-muted text-xs font-bold tracking-[0.08em] uppercase">
                  Finish: <span className="text-ink">{finish?.name}</span>
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.finishes.map((item, idx) => (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => setFinishIdx(idx)}
                      aria-pressed={idx === finishIdx}
                      className={cn(
                        'inline-flex min-h-10 items-center gap-2 rounded-full border px-3 text-xs font-semibold transition',
                        idx === finishIdx
                          ? 'border-brand-blue bg-new-bg text-brand-navy'
                          : 'border-border text-ink hover:border-border-strong bg-white',
                      )}
                    >
                      <span
                        className="border-ink/20 h-3.5 w-3.5 rounded-full border"
                        style={{ backgroundColor: item.swatchHex }}
                        aria-hidden="true"
                      />
                      <span>{item.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="mt-5">
              <p className="text-muted text-xs font-bold tracking-[0.08em] uppercase">
                Configuration / Storage
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.storages.map((opt, idx) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => setStorageIdx(idx)}
                    aria-pressed={idx === storageIdx}
                    className={cn(
                      'inline-flex min-h-11 items-center gap-2 rounded-xl border px-3.5 text-sm font-semibold transition',
                      idx === storageIdx
                        ? 'border-navy-deep bg-navy-deep text-white'
                        : 'border-border text-ink hover:border-brand-navy bg-white',
                    )}
                  >
                    <span>{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="border-border bg-canvas mt-5 rounded-2xl border p-4">
              <p className="text-brand-navy flex items-center gap-1.5 text-xs font-bold tracking-[0.08em] uppercase">
                <ShieldCheck className="text-brand-blue h-4 w-4" aria-hidden="true" />
                4-Point Live Proof Checklist
              </p>
              <ul className="text-ink/85 mt-2.5 grid gap-1.5 text-xs sm:grid-cols-2">
                {product.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-1.5">
                    <CheckCircle2
                      className="text-used-fg h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <label className="border-border text-muted mt-3 flex cursor-pointer items-center gap-2 border-t pt-2.5 text-xs font-medium">
                <input
                  type="checkbox"
                  checked={requestProof}
                  onChange={(e) => setRequestProof(e.target.checked)}
                  className="accent-brand-blue h-4 w-4 rounded"
                />
                <span>Include request for unedited video &amp; *#06# IMEI check</span>
              </label>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-whatsapp hover:bg-whatsapp-hover inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold text-white transition"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Order on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  onAddToBag(
                    product,
                    storage.label,
                    finish?.name ?? 'Standard',
                    storage.priceNaira,
                    previewImg,
                  );
                  onClose();
                }}
                className="border-border-strong text-ink hover:border-brand-navy hover:bg-surface inline-flex min-h-12 items-center justify-center gap-2 rounded-full border bg-white px-5 text-sm font-semibold transition"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span>Add to Bag</span>
              </button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
