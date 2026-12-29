import { formatNaira } from '@/lib/money';
import { cn } from '@/lib/utils';

interface PriceTextProps {
  amountNaira: number;
  className?: string;
  prefix?: string;
}

export function PriceText({ amountNaira, className, prefix }: PriceTextProps) {
  return (
    <span className={cn('tabular-money font-bold tracking-[-0.03em]', className)}>
      {prefix ?? ''}
      {formatNaira(amountNaira)}
    </span>
  );
}
