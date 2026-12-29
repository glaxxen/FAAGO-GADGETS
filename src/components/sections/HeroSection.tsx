import { ArrowRight, RefreshCw, ShieldCheck, Sparkles } from 'lucide-react';
import heroLineupImg from '@/assets/products/hero-lineup.jpg';
import { WhatsAppIcon } from '@/components/shared/WhatsAppIcon';
import { STORE_INFO } from '@/config/store';
import { buildGeneralChatUrl } from '@/lib/whatsapp';

export function HeroSection() {
  return (
    <section id="top" className="mx-auto max-w-7xl px-4 pt-5 pb-8 sm:px-6 sm:pt-7 lg:px-8">
      <div className="border-border overflow-hidden rounded-[28px] border bg-white shadow-[var(--shadow-card)]">
        <div className="grid items-center gap-8 px-6 pt-8 pb-6 sm:px-10 sm:pt-12 lg:grid-cols-12 lg:gap-6 lg:px-12 lg:pt-12 lg:pb-8">
          <div className="lg:col-span-5">
            <p className="border-border bg-surface text-brand-navy inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold">
              <Sparkles className="text-brand-blue h-3.5 w-3.5" aria-hidden="true" />
              <span>{STORE_INFO.tagline}</span>
            </p>

            <h1 className="type-hero text-ink mt-5 font-extrabold">
              Genuine phones. <span className="text-brand-blue">Ready to swap or own.</span>
            </h1>

            <p className="text-muted mt-4 max-w-lg text-base leading-relaxed sm:text-[17px]">
              Shop <strong className="text-ink font-semibold">Brand New</strong> &amp; certified{' '}
              <strong className="text-ink font-semibold">UK-Used</strong> iPhones, Samsung, Pixel,
              Xiaomi, Huawei, Infinix &amp; Tecno — plus Watches, AirPods &amp; original
              accessories.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#catalog"
                className="bg-gold text-ink hover:bg-gold-hover inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-bold transition active:scale-[0.98]"
              >
                <span>Shop Now</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={buildGeneralChatUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-whatsapp hover:bg-whatsapp-hover inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold text-white transition active:scale-[0.98]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              <a
                href="#swap"
                className="text-brand-blue hover:text-brand-blue-dark inline-flex items-center gap-1.5 font-semibold transition"
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                <span>Estimate a Phone Swap</span>
              </a>
              <a
                href={`tel:${STORE_INFO.phoneE164}`}
                className="text-muted tabular-money hover:text-brand-navy font-semibold transition"
              >
                {STORE_INFO.phoneDisplayIntl}
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-canvas relative overflow-hidden rounded-3xl">
              <img
                src={heroLineupImg}
                alt="iPhone 18 Pro finishes in Glacier, Silver, Black, and Burgundy behind the foldable iPhone Duo"
                width={1344}
                height={756}
                loading="eager"
                className="aspect-[16/9] h-full w-full object-cover"
              />
              <div className="border-border/70 text-muted flex flex-wrap items-center justify-between gap-2 border-t bg-white/90 px-4 py-2.5 text-xs backdrop-blur-sm">
                <span className="text-ink font-semibold">
                  Featured: iPhone 18 Pro Series &amp; Foldable iPhone Duo
                </span>
                <span className="text-brand-navy inline-flex items-center gap-1.5 font-semibold">
                  <ShieldCheck className="text-brand-blue h-3.5 w-3.5" aria-hidden="true" />
                  100% Genuine · Direct WhatsApp Desk
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-border bg-canvas/70 grid grid-cols-2 border-t sm:grid-cols-4">
          {[
            { label: 'Brand New Phones', sub: 'Factory sealed' },
            { label: 'UK Used Phones', sub: 'Tested Battery Health' },
            { label: 'We Do Swap!', sub: 'Instant trade-in estimate' },
            { label: 'Accessories', sub: 'Chargers, cases & audio' },
          ].map((item, idx) => (
            <div
              key={item.label}
              className={`px-4 py-3.5 sm:px-6 ${
                idx % 2 === 1 ? 'border-border border-l' : ''
              } ${idx >= 2 ? 'border-border border-t sm:border-t-0 sm:border-l' : ''}`}
            >
              <p className="font-display text-ink text-sm font-bold">{item.label}</p>
              <p className="text-muted text-xs">{item.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
