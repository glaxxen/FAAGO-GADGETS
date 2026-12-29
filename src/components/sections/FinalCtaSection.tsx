import { Phone } from 'lucide-react';
import { WhatsAppIcon } from '@/components/shared/WhatsAppIcon';
import { STORE_INFO } from '@/config/store';
import { buildGeneralChatUrl } from '@/lib/whatsapp';

export function FinalCtaSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-4 pb-14 sm:px-6 lg:px-8">
      <div className="border-border flex flex-col items-start justify-between gap-6 rounded-[28px] border bg-white px-6 py-10 sm:px-10 md:flex-row md:items-center">
        <div>
          <p className="text-brand-blue text-xs font-bold tracking-[0.12em] uppercase">
            {STORE_INFO.brandName} · {STORE_INFO.carrierNote}
          </p>
          <h2 className="type-section-title text-ink mt-1.5 font-extrabold">
            {STORE_INFO.dealsTagline}
          </h2>
          <p className="text-muted mt-2 max-w-lg text-sm">
            Ask for live prices, a real 360° video, or your swap balance directly on WhatsApp or
            call{' '}
            <strong className="text-ink tabular-money font-semibold">
              {STORE_INFO.phoneDisplayIntl}
            </strong>
            .
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap gap-3">
          <a
            href={buildGeneralChatUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-whatsapp hover:bg-whatsapp-hover inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-sm font-semibold text-white transition active:scale-[0.98]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Order on WhatsApp</span>
          </a>
          <a
            href={`tel:${STORE_INFO.phoneE164}`}
            className="border-border-strong text-ink hover:border-brand-navy hover:text-brand-navy inline-flex min-h-12 items-center gap-2 rounded-full border bg-white px-5 text-sm font-semibold transition"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>{STORE_INFO.phoneDisplayLocal}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
