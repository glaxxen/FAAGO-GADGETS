import { describe, expect, it } from 'vitest';
import { calcSwapEstimate, formatCompactNaira, formatNaira, sumBagTotal } from '@/lib/money';

describe('money helpers (integer Naira)', () => {
  it('formats Naira amounts cleanly with no decimals', () => {
    expect(formatNaira(0)).toBe('₦0');
    expect(formatNaira(35000)).toBe('₦35,000');
    expect(formatNaira(2850000)).toBe('₦2,850,000');
    expect(formatNaira(4150000)).toBe('₦4,150,000');
  });

  it('formats compact swap offsets cleanly', () => {
    expect(formatCompactNaira(1500000)).toBe('₦1.5M');
    expect(formatCompactNaira(2000000)).toBe('₦2M');
    expect(formatCompactNaira(850000)).toBe('₦850k');
  });

  it('calculates swap top-ups accurately without floats', () => {
    const res = calcSwapEstimate(2_850_000, 680_000);
    expect(res.topUp).toBe(2_170_000);
    expect(res.cashbackPotential).toBe(0);

    const over = calcSwapEstimate(860_000, 1_200_000);
    expect(over.topUp).toBe(0);
    expect(over.cashbackPotential).toBe(340_000);
  });

  it('sums inquiry bag totals safely', () => {
    expect(
      sumBagTotal([
        { unitPriceNaira: 2_550_000, quantity: 1 },
        { unitPriceNaira: 35_000, quantity: 2 },
      ]),
    ).toBe(2_620_000);
  });

  it('rejects negative amounts', () => {
    expect(() => formatNaira(-100)).toThrow(RangeError);
  });
});
