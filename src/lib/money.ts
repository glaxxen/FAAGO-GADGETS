/**
 * Integer Nigerian Naira (₦) arithmetic and formatting helpers.
 * Never use floating-point math for prices, swap credits, or totals.
 */
const NGN_FORMATTER = new Intl.NumberFormat('en-NG', {
  maximumFractionDigits: 0,
  minimumFractionDigits: 0,
});

export function assertSafeIntegerNaira(amount: number): number {
  if (!Number.isSafeInteger(amount) || amount < 0) {
    throw new RangeError(`Expected non-negative safe integer Naira amount, got ${amount}`);
  }
  return amount;
}

export function formatNaira(amountNaira: number): string {
  const safe = assertSafeIntegerNaira(Math.round(amountNaira));
  return `₦${NGN_FORMATTER.format(safe)}`;
}

export function formatCompactNaira(amountNaira: number): string {
  const safe = assertSafeIntegerNaira(Math.round(amountNaira));
  if (safe >= 1_000_000) {
    const whole = Math.floor(safe / 1_000_000);
    const tenths = Math.floor((safe % 1_000_000) / 100_000);
    return tenths === 0 ? `₦${whole}M` : `₦${whole}.${tenths}M`;
  }
  if (safe >= 1_000) {
    return `₦${Math.round(safe / 1_000)}k`;
  }
  return formatNaira(safe);
}

export function calcSwapEstimate(
  targetPriceNaira: number,
  tradeInValueNaira: number,
): {
  targetPrice: number;
  credit: number;
  topUp: number;
  cashbackPotential: number;
} {
  const target = assertSafeIntegerNaira(targetPriceNaira);
  const credit = assertSafeIntegerNaira(tradeInValueNaira);
  if (credit >= target) {
    return {
      targetPrice: target,
      credit,
      topUp: 0,
      cashbackPotential: credit - target,
    };
  }
  return {
    targetPrice: target,
    credit,
    topUp: target - credit,
    cashbackPotential: 0,
  };
}

export function sumBagTotal(
  items: ReadonlyArray<{ unitPriceNaira: number; quantity: number }>,
): number {
  return items.reduce((acc, item) => {
    const unit = assertSafeIntegerNaira(item.unitPriceNaira);
    const qty = assertSafeIntegerNaira(item.quantity);
    return acc + unit * qty;
  }, 0);
}
