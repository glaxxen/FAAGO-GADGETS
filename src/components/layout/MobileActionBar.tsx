import { Phone, ShoppingBag } from 'lucide-react';
import { WhatsAppIcon } from '@/components/shared/WhatsAppIcon';
import { STORE_INFO } from '@/config/store';
import { buildGeneralChatUrl } from '@/lib/whatsapp';

interface MobileActionBarProps {
  bagCount: number;
  onOpenBag: () => void;
}

export function MobileActionBar({ bagCount, onOpenBag }: MobileActionBarProps) {
  return (
    <div
      className="border-border fixed inset-x-0 bottom-0 z-30 border-t bg-white/95 px-3 pt-2 backdrop-blur-md md:hidden"
      style={{ paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom))' }}
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={`tel:${STORE_INFO.phoneE164}`}
          className="border-border-strong text-ink inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border bg-white px-2 text-xs font-semibold transition active:scale-[0.98]"
        >
          <Phone className="text-brand-navy h-4 w-4" aria-hidden="true" />
          <span>Call</span>
        </a>

        <button
          type="button"
          onClick={onOpenBag}
          className="border-border-strong bg-surface text-brand-navy inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border px-2 text-xs font-semibold transition active:scale-[0.98]"
        >
          <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          <span className="tabular-money">Bag{bagCount > 0 ? ` (${bagCount})` : ''}</span>
        </button>

        <a
          href={buildGeneralChatUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-whatsapp inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full px-2 text-xs font-semibold text-white transition active:scale-[0.98]"
        >
          <WhatsAppIcon className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
