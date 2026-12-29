import { ArrowRight, RefreshCw, Sparkles } from 'lucide-react';
import { WhatsAppIcon } from '@/components/shared/WhatsAppIcon';
import { STORE_INFO } from '@/config/store';
import { buildUpgradeInquiryUrl } from '@/lib/whatsapp';

export function UpgradeSpotlightSection() {
  return (
    <section id="upgrade" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-10 sm:px-6 lg:px-8">
      <div className="bg-navy-deep relative overflow-hidden rounded-[28px] px-6 py-10 text-white sm:px-10 sm:py-12 lg:px-14">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="text-gold inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Upgrade Program</span>
            </span>

            <h2 className="type-section-title mt-4 font-extrabold text-white">
              {STORE_INFO.upgradeHeadline}
            </h2>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80">
              Ready to step up from your current phone to the{' '}
              <strong className="font-semibold text-white">iPhone 18 Pro</strong> or{' '}
              <strong className="font-semibold text-white">foldable iPhone Duo</strong>? Ask our
              desk about instant phone swaps and any flexible upgrade or payment arrangements
              currently available.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={buildUpgradeInquiryUrl('iPhone 18 Pro / iPhone Duo')}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gold text-ink hover:bg-gold-hover inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-sm font-bold transition active:scale-[0.98]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Ask About Upgrade Options</span>
              </a>
              <a
                href="#swap"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                <span>Try Swap Estimator</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="space-y-3 rounded-2xl border border-white/15 bg-white/8 p-5 sm:p-6">
              {[
                {
                  title: '1. Keep using what you own',
                  copy: 'Use your current iPhone, Samsung, or Pixel to offset the cost of your next upgrade.',
                },
                {
                  title: '2. Transparent live quote',
                  copy: 'Get a straightforward Naira balance before you commit — zero hidden charges.',
                },
                {
                  title: '3. Seamless handover',
                  copy: 'Test Face ID, cameras, Battery Health, and data transfer cleanly before you leave.',
                },
              ].map((step) => (
                <div
                  key={step.title}
                  className="flex items-start gap-3 border-b border-white/12 pb-3 last:border-b-0 last:pb-0"
                >
                  <ArrowRight className="text-gold mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-display text-sm font-bold text-white">{step.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-white/75">{step.copy}</p>
                  </div>
                </div>
              ))}
              <p className="pt-2 text-[11px] leading-snug text-white/60">
                Note: Specific lease or installment eligibility (if offered) is confirmed directly
                on WhatsApp with {STORE_INFO.brandName}.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
