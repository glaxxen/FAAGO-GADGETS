import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import { BrandLogo } from '@/components/shared/BrandLogo';
import { WhatsAppIcon } from '@/components/shared/WhatsAppIcon';
import { STORE_INFO } from '@/config/store';
import { buildGeneralChatUrl } from '@/lib/whatsapp';

interface HeaderProps {
  bagCount: number;
  showPreviewBanner: boolean;
  onDismissPreview: () => void;
  onOpenSearch: () => void;
  onOpenBag: () => void;
}

const NAV_LINKS = [
  { href: '#catalog', label: 'Shop' },
  { href: '#swap', label: 'Swap' },
  { href: '#upgrade', label: 'Upgrade' },
  { href: '#accessories', label: 'Accessories' },
  { href: '#trust', label: 'Why Us' },
] as const;

export function Header({
  bagCount,
  showPreviewBanner,
  onDismissPreview,
  onOpenSearch,
  onOpenBag,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="border-border/80 sticky top-0 z-40 w-full border-b bg-white/95 backdrop-blur-md">
      {showPreviewBanner ? (
        <div className="bg-navy-deep text-white">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 text-xs sm:px-6 lg:px-8">
            <p className="min-w-0 leading-snug">
              <span className="text-gold font-semibold">Concept preview</span> prepared for{' '}
              <strong className="font-semibold">{STORE_INFO.brandName}</strong> (
              {STORE_INFO.phoneDisplayIntl})
              <span className="hidden sm:inline"> — indicative sample pricing shown.</span>
            </p>
            <button
              type="button"
              onClick={onDismissPreview}
              aria-label="Dismiss preview banner"
              className="inline-flex h-8 shrink-0 items-center gap-1 rounded-full border border-white/25 px-3 text-[11px] font-semibold text-white transition hover:bg-white/15"
            >
              <span>Dismiss</span>
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-1.5 px-3 sm:gap-2 sm:px-5 lg:gap-3 lg:px-8">
        <a
          href="#top"
          className="focus-visible:outline-brand-blue shrink-0 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2"
          aria-label={`${STORE_INFO.brandName} home`}
        >
          <BrandLogo />
        </a>

        <nav
          className="hidden items-center gap-0.5 md:flex lg:gap-1"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-ink/80 hover:bg-surface hover:text-brand-navy rounded-full px-2.5 py-2 text-sm font-medium whitespace-nowrap transition lg:px-3.5"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-0 sm:gap-1.5 lg:gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search gadgets"
            className="text-ink hover:bg-surface inline-flex h-11 w-11 items-center justify-center rounded-full transition"
          >
            <Search className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`Open inquiry bag (${bagCount} ${bagCount === 1 ? 'item' : 'items'})`}
            className="text-ink hover:bg-surface relative inline-flex h-11 w-11 items-center justify-center rounded-full transition"
          >
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            {bagCount > 0 ? (
              <span className="bg-brand-blue tabular-money absolute top-1.5 right-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[11px] leading-none font-bold text-white">
                {bagCount}
              </span>
            ) : null}
          </button>

          <a
            href={buildGeneralChatUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-whatsapp hover:bg-whatsapp-hover hidden min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold text-white transition lg:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="text-ink hover:bg-surface inline-flex h-11 w-11 items-center justify-center rounded-full transition md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="border-border border-t bg-white px-4 pt-3 pb-5 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-ink hover:bg-surface flex min-h-11 items-center rounded-xl px-3 text-base font-medium transition"
              >
                {link.label}
              </a>
            ))}
            <a
              href={buildGeneralChatUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="bg-whatsapp hover:bg-whatsapp-hover mt-2 inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold text-white transition"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Chat on WhatsApp ({STORE_INFO.phoneDisplayLocal})</span>
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
