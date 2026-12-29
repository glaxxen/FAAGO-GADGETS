import type { BrandName } from '@/config/store';
import { cn } from '@/lib/utils';

interface BrandMarkProps {
  brand: BrandName;
  active?: boolean;
  className?: string;
}

/**
 * Clean, sharp, vector-crisp typographic brand marks matching the 7 brands
 * shown on the client flyer without relying on external hotlinked logo files.
 */
export function BrandMark({ brand, active = false, className }: BrandMarkProps) {
  const base = cn(
    'inline-flex items-center justify-center leading-none transition-colors',
    active ? 'text-navy-deep' : 'text-ink/85 group-hover:text-navy-deep',
    className,
  );

  switch (brand) {
    case 'Apple':
      return (
        <span className={cn(base, 'font-display gap-1.5 text-[15px] font-bold tracking-[-0.02em]')}>
          <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 fill-current" aria-hidden="true">
            <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
          </svg>
          <span>Apple</span>
        </span>
      );
    case 'Samsung':
      return (
        <span
          className={cn(
            base,
            'font-display text-[13px] font-extrabold tracking-[0.14em] uppercase',
          )}
        >
          SAMSUNG
        </span>
      );
    case 'Xiaomi':
      return (
        <span className={cn(base, 'font-display gap-1.5 text-[14px] font-bold tracking-[-0.02em]')}>
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-[5px] bg-[#FF6900] text-[10px] font-extrabold text-white">
            mi
          </span>
          <span>Xiaomi</span>
        </span>
      );
    case 'Google':
      return (
        <span className={cn(base, 'font-display gap-1.5 text-[14px] font-bold tracking-[-0.02em]')}>
          <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M23.52 12.27c0-.85-.08-1.68-.22-2.48H12v4.69h6.46a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.58-5.17 3.58-8.83z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.07 7.94-2.9l-3.88-3c-1.07.72-2.45 1.15-4.06 1.15-3.13 0-5.78-2.11-6.73-4.96H1.26v3.1A12 12 0 0 0 12 24z"
            />
            <path
              fill="#FBBC05"
              d="M5.27 14.29a7.2 7.2 0 0 1 0-4.58v-3.1H1.26a12 12 0 0 0 0 10.78l4.01-3.1z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.26 6.61l4.01 3.1C6.22 6.86 8.87 4.75 12 4.75z"
            />
          </svg>
          <span>Google</span>
        </span>
      );
    case 'Huawei':
      return (
        <span
          className={cn(
            base,
            'font-display gap-1.5 text-[13px] font-extrabold tracking-[0.08em] uppercase',
          )}
        >
          <span className="h-2.5 w-2.5 rounded-full bg-[#CF0A2C]" aria-hidden="true" />
          <span>HUAWEI</span>
        </span>
      );
    case 'Infinix':
      return (
        <span className={cn(base, 'font-display text-[15px] font-bold tracking-[-0.02em]')}>
          Infinix
        </span>
      );
    case 'Tecno':
      return (
        <span
          className={cn(
            base,
            'font-display text-[13.5px] font-extrabold tracking-[0.12em] uppercase',
          )}
        >
          TECNO
        </span>
      );
  }
}
