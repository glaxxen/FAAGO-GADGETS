import { ArrowRight, RefreshCw, ShieldCheck } from 'lucide-react';
import { useMemo, useState } from 'react';
import { PriceText } from '@/components/shared/PriceText';
import { WhatsAppIcon } from '@/components/shared/WhatsAppIcon';
import { SWAP_CONDITIONS, SWAP_IN_DEVICES, calculateIndicativeTradeIn } from '@/data/swap-devices';
import { calcSwapEstimate } from '@/lib/money';
import { cn } from '@/lib/utils';
import { buildSwapRequestUrl } from '@/lib/whatsapp';
import type { Product } from '@/types/product';

interface SwapEstimatorSectionProps {
  upgradeTargets: readonly Product[];
}

export function SwapEstimatorSection({ upgradeTargets }: SwapEstimatorSectionProps) {
  const [deviceId, setDeviceId] = useState<string>('ip-13-pm');
  const [storageLabel, setStorageLabel] = useState<string>('256GB');
  const [conditionId, setConditionId] = useState<'clean' | 'good' | 'fair'>('clean');
  const [targetId, setTargetId] = useState<string>(
    upgradeTargets[1]?.id ?? upgradeTargets[0]?.id ?? '',
  );

  const currentDevice = useMemo(
    () => SWAP_IN_DEVICES.find((d) => d.id === deviceId) ?? SWAP_IN_DEVICES[0],
    [deviceId],
  );

  const effectiveStorage = useMemo(() => {
    const found = currentDevice.storages.find((s) => s.label === storageLabel);
    return found ? found.label : currentDevice.storages[0].label;
  }, [currentDevice, storageLabel]);

  const condition = useMemo(
    () => SWAP_CONDITIONS.find((c) => c.id === conditionId) ?? SWAP_CONDITIONS[0],
    [conditionId],
  );

  const targetProduct = useMemo(
    () => upgradeTargets.find((p) => p.id === targetId) ?? upgradeTargets[0],
    [upgradeTargets, targetId],
  );

  const estimatedCredit = useMemo(
    () => calculateIndicativeTradeIn(currentDevice, effectiveStorage, condition),
    [currentDevice, effectiveStorage, condition],
  );

  const targetStorage = targetProduct.storages[0];
  const calc = calcSwapEstimate(targetStorage.priceNaira, estimatedCredit);

  const swapWaUrl = buildSwapRequestUrl({
    currentDevice: currentDevice.label,
    currentStorage: effectiveStorage,
    currentCondition: condition.label,
    targetDevice: targetProduct.name,
    targetStorage: targetStorage.label,
    estimatedCreditNaira: calc.credit,
    estimatedTopUpNaira: calc.topUp,
  });

  function handleDeviceChange(nextId: string) {
    setDeviceId(nextId);
    const nextDev = SWAP_IN_DEVICES.find((d) => d.id === nextId);
    if (nextDev) setStorageLabel(nextDev.storages[0].label);
  }

  return (
    <section id="swap" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-border overflow-hidden rounded-[28px] border bg-white shadow-[var(--shadow-card)]">
        <div className="grid lg:grid-cols-12">
          <div className="bg-navy-deep flex flex-col justify-between p-6 text-white sm:p-10 lg:col-span-5">
            <div>
              <span className="bg-gold text-ink inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-extrabold tracking-[0.06em] uppercase">
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>We Do Swap!</span>
              </span>

              <h2 className="type-section-title mt-5 font-extrabold text-white">
                Trade in your current phone. Pay only the balance.
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-[15px]">
                Get a fast, realistic Naira estimate right here — then send it straight to our
                WhatsApp desk with clear photos to lock in your final swap quote.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-white/85">
                {[
                  'Pick your current device, storage & physical condition',
                  'Choose the iPhone or Android you want to step up to',
                  'Send the formatted estimate directly on WhatsApp',
                ].map((line, i) => (
                  <li key={line} className="flex items-start gap-3">
                    <span className="text-gold tabular-money inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/15 text-xs font-bold">
                      {i + 1}
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex items-start gap-2.5 rounded-2xl border border-white/15 bg-white/8 p-4 text-xs leading-relaxed text-white/80">
              <ShieldCheck className="text-gold mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <p>
                Estimates are illustrative retail guides. Final credit depends on physical screen
                condition, Battery Health %, Face ID / biometrics &amp; clean IMEI verification.
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-10 lg:col-span-7">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="text-muted mb-1.5 block text-xs font-bold tracking-[0.08em] uppercase">
                  1. Your Current Phone
                </span>
                <select
                  value={deviceId}
                  onChange={(e) => handleDeviceChange(e.target.value)}
                  className="border-border-strong bg-canvas text-ink focus:border-brand-blue min-h-12 w-full rounded-xl border px-3.5 text-base font-semibold focus:bg-white focus:outline-none"
                >
                  {SWAP_IN_DEVICES.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="text-muted mb-1.5 block text-xs font-bold tracking-[0.08em] uppercase">
                  Storage Capacity
                </span>
                <select
                  value={effectiveStorage}
                  onChange={(e) => setStorageLabel(e.target.value)}
                  className="border-border-strong bg-canvas text-ink focus:border-brand-blue min-h-12 w-full rounded-xl border px-3.5 text-base font-semibold focus:bg-white focus:outline-none"
                >
                  {currentDevice.storages.map((s) => (
                    <option key={s.label} value={s.label}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="mt-5">
              <span className="text-muted mb-2 block text-xs font-bold tracking-[0.08em] uppercase">
                2. Condition Grade
              </span>
              <div className="grid gap-2.5 sm:grid-cols-3">
                {SWAP_CONDITIONS.map((c) => {
                  const selected = c.id === conditionId;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setConditionId(c.id)}
                      aria-pressed={selected}
                      className={cn(
                        'flex min-h-20 flex-col items-start rounded-2xl border p-3.5 text-left transition',
                        selected
                          ? 'border-brand-blue bg-new-bg ring-brand-blue ring-1'
                          : 'border-border hover:border-border-strong bg-white',
                      )}
                    >
                      <span className="text-ink text-sm font-bold">{c.label}</span>
                      <span className="text-muted mt-1 text-[11px] leading-snug">
                        {c.description}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5">
              <label className="block">
                <span className="text-muted mb-1.5 block text-xs font-bold tracking-[0.08em] uppercase">
                  3. Upgrade To
                </span>
                <select
                  value={targetProduct.id}
                  onChange={(e) => setTargetId(e.target.value)}
                  className="border-border-strong bg-canvas text-ink focus:border-brand-blue min-h-12 w-full rounded-xl border px-3.5 text-base font-semibold focus:bg-white focus:outline-none"
                >
                  {upgradeTargets.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.storages[0].label} · {p.conditionLabel})
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="border-border bg-canvas mt-6 rounded-2xl border p-5">
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <p className="text-muted text-xs font-medium">Target price</p>
                  <PriceText
                    amountNaira={calc.targetPrice}
                    className="text-ink mt-0.5 block text-lg"
                  />
                </div>
                <div>
                  <p className="text-muted text-xs font-medium">Est. trade-in credit</p>
                  <PriceText
                    amountNaira={calc.credit}
                    prefix="−"
                    className="text-used-fg mt-0.5 block text-lg"
                  />
                </div>
                <div className="sm:border-border sm:border-l sm:pl-4">
                  <p className="text-brand-navy text-xs font-bold tracking-[0.06em] uppercase">
                    Est. Balance
                  </p>
                  <PriceText
                    amountNaira={calc.topUp}
                    className="text-navy-deep mt-0.5 block text-2xl"
                  />
                </div>
              </div>

              <div className="border-border mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4">
                <span className="text-muted text-xs">
                  {calc.cashbackPotential > 0
                    ? `Eligible for est. cashback difference up to ₦${calc.cashbackPotential.toLocaleString('en-NG')}.`
                    : 'Subject to quick inspection & clean IMEI check.'}
                </span>

                <a
                  href={swapWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-whatsapp hover:bg-whatsapp-hover inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold text-white transition active:scale-[0.98] sm:w-auto"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Send Swap Estimate on WhatsApp</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
