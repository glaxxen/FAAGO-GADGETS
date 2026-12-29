import { BadgeCheck, ShieldCheck, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

export type ConditionTier = 'brand-new' | 'uk-used-a-plus' | 'uk-used-a';

interface ConditionBadgeProps {
  tier: ConditionTier;
  className?: string;
}

const META: Record<
  ConditionTier,
  { label: string; bg: string; fg: string; Icon: typeof Sparkles }
> = {
  'brand-new': {
    label: 'Brand New',
    bg: 'bg-new-bg',
    fg: 'text-new-fg',
    Icon: Sparkles,
  },
  'uk-used-a-plus': {
    label: 'UK Used · Grade A+',
    bg: 'bg-used-bg',
    fg: 'text-used-fg',
    Icon: BadgeCheck,
  },
  'uk-used-a': {
    label: 'UK Used · Grade A',
    bg: 'bg-used-bg',
    fg: 'text-used-fg',
    Icon: ShieldCheck,
  },
};

export function ConditionBadge({ tier, className }: ConditionBadgeProps) {
  const { label, bg, fg, Icon } = META[tier];
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs leading-none font-semibold',
        bg,
        fg,
        className,
      )}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
