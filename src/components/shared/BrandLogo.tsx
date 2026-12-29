import markPng from '@/assets/branding/faago-mark-transparent.png';
import { STORE_INFO } from '@/config/store';
import { cn } from '@/lib/utils';

interface BrandLogoProps {
  surface?: 'light' | 'dark';
  showTagline?: boolean;
  className?: string;
}

export function BrandLogo({ surface = 'light', showTagline = false, className }: BrandLogoProps) {
  const isDark = surface === 'dark';

  return (
    <span className={cn('inline-flex items-center gap-1.5 select-none sm:gap-2.5', className)}>
      <span
        className={cn(
          'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition sm:h-10 sm:w-10',
          isDark ? 'bg-white p-1 shadow-sm' : 'bg-transparent',
        )}
      >
        <img
          src={markPng}
          alt={`${STORE_INFO.brandName} logo`}
          width={40}
          height={40}
          className="h-full w-full object-contain"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[14px] font-extrabold tracking-[-0.03em] whitespace-nowrap sm:text-[18px]">
          <span className={isDark ? 'text-white' : 'text-brand-navy'}>{STORE_INFO.brandFirst}</span>{' '}
          <span className={isDark ? 'text-gold' : 'text-brand-blue'}>{STORE_INFO.brandSecond}</span>
        </span>
        {showTagline ? (
          <span
            className={cn(
              'mt-1 text-[11px] font-medium tracking-normal',
              isDark ? 'text-white/75' : 'text-muted',
            )}
          >
            {STORE_INFO.tagline}
          </span>
        ) : null}
      </span>
    </span>
  );
}
