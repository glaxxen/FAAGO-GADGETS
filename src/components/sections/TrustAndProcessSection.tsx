import { BadgeCheck, Clock, ShieldCheck, Wallet } from 'lucide-react';
import { LIVE_PROOF_STEPS, STORE_INFO, TRUST_PILLARS } from '@/config/store';

const PILLAR_ICONS = [ShieldCheck, Wallet, BadgeCheck, Clock] as const;

export function TrustAndProcessSection() {
  return (
    <section id="trust" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-brand-blue text-xs font-bold tracking-[0.12em] uppercase">
            {STORE_INFO.genuineSeal}
          </p>
          <h2 className="type-section-title text-ink mt-1 font-extrabold">
            Why buy from <span className="text-brand-navy">{STORE_INFO.brandName}?</span>
          </h2>
        </div>
        <p className="text-muted max-w-md text-sm">
          Four commitments backed by a real live-video &amp; IMEI inspection check before every
          purchase.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {TRUST_PILLARS.map((pillar, i) => {
          const Icon = PILLAR_ICONS[i] ?? ShieldCheck;
          return (
            <div
              key={pillar.title}
              className="border-border hover:border-border-strong rounded-2xl border bg-white p-5 transition"
            >
              <span className="bg-new-bg text-brand-navy inline-flex h-11 w-11 items-center justify-center rounded-xl">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="font-display text-ink mt-4 text-base font-bold">{pillar.title}</h3>
              <p className="text-muted mt-1.5 text-sm leading-relaxed">{pillar.description}</p>
            </div>
          );
        })}
      </div>

      <div className="border-border mt-8 rounded-3xl border bg-white p-6 sm:p-8">
        <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <h3 className="font-display text-ink text-xl font-extrabold sm:text-2xl">
            How buying works.{' '}
            <span className="text-muted font-bold">Zero guesswork before you pay.</span>
          </h3>
          <span className="text-brand-blue text-xs font-semibold">4-Step Live Proof Protocol</span>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {LIVE_PROOF_STEPS.map((item) => (
            <div key={item.step} className="relative flex flex-col gap-2">
              <span className="font-display text-brand-blue tabular-money text-2xl font-extrabold">
                {item.step}
              </span>
              <h4 className="font-display text-ink text-sm font-bold">{item.title}</h4>
              <p className="text-muted text-sm leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
