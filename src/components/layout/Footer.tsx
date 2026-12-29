import { Check, Copy, Phone, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { BrandLogo } from '@/components/shared/BrandLogo';
import { WhatsAppIcon } from '@/components/shared/WhatsAppIcon';
import { STORE_INFO, SUPPORTED_BRANDS } from '@/config/store';
import { copyTextToClipboard } from '@/lib/clipboard';
import { buildGeneralChatUrl } from '@/lib/whatsapp';

export function Footer() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    const ok = await copyTextToClipboard(STORE_INFO.phoneDisplayIntl);
    if (ok) {
      setCopied(true);
      toast.success(`Copied ${STORE_INFO.phoneDisplayIntl}`);
      window.setTimeout(() => setCopied(false), 2000);
    } else {
      toast.error('Could not copy automatically — please select the phone number.');
    }
  }

  return (
    <footer className="bg-navy-deep pb-24 text-white md:pb-12">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandLogo surface="dark" showTagline />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/75">
              Brand new phones, certified UK-used devices, genuine accessories, and phone swaps
              across Apple, Samsung, Xiaomi, Google, Huawei, Infinix, and Tecno.
            </p>
            <div className="text-gold mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{STORE_INFO.genuineSeal}</span>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-gold text-xs font-bold tracking-[0.14em] uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <a href="#catalog" className="transition hover:text-white">
                  Shop Phones &amp; Gadgets
                </a>
              </li>
              <li>
                <a href="#swap" className="transition hover:text-white">
                  We Do Swap! Estimator
                </a>
              </li>
              <li>
                <a href="#upgrade" className="transition hover:text-white">
                  Apple Upgrade Inquiry
                </a>
              </li>
              <li>
                <a href="#accessories" className="transition hover:text-white">
                  Watches, Audio &amp; Accessories
                </a>
              </li>
              <li>
                <a href="#faq" className="transition hover:text-white">
                  Frequently Asked Questions
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-gold text-xs font-bold tracking-[0.14em] uppercase">
              Direct Contact
            </h3>
            <p className="font-display tabular-money mt-4 text-2xl font-extrabold tracking-[-0.02em] text-white">
              {STORE_INFO.phoneDisplayIntl}
            </p>
            <p className="mt-1 text-xs text-white/65">
              {STORE_INFO.carrierNote} · Pickup &amp; delivery details confirmed on WhatsApp
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={buildGeneralChatUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-whatsapp-bright text-ink inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-bold transition hover:brightness-95"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
              <a
                href={`tel:${STORE_INFO.phoneE164}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call</span>
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-4 text-sm font-medium text-white/90 transition hover:bg-white/10"
              >
                {copied ? (
                  <Check className="text-whatsapp-bright h-4 w-4" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/12 pt-6 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {STORE_INFO.year} {STORE_INFO.brandName}. All brands carried:{' '}
            {SUPPORTED_BRANDS.join(' · ')}.
          </p>
          <p>Indicative NGN prices shown — confirm live daily stock &amp; rates on WhatsApp.</p>
        </div>
      </div>
    </footer>
  );
}
