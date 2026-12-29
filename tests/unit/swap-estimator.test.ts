import { describe, expect, it } from 'vitest';
import { SWAP_CONDITIONS, SWAP_IN_DEVICES, calculateIndicativeTradeIn } from '@/data/swap-devices';

describe('swap estimator math', () => {
  it('returns rounded clean ₦5,000 increments scaled by condition', () => {
    const ip13pm = SWAP_IN_DEVICES.find((d) => d.id === 'ip-13-pm')!;
    const clean = SWAP_CONDITIONS.find((c) => c.id === 'clean')!;
    const good = SWAP_CONDITIONS.find((c) => c.id === 'good')!;
    const fair = SWAP_CONDITIONS.find((c) => c.id === 'fair')!;

    const cVal = calculateIndicativeTradeIn(ip13pm, '256GB', clean);
    const gVal = calculateIndicativeTradeIn(ip13pm, '256GB', good);
    const fVal = calculateIndicativeTradeIn(ip13pm, '256GB', fair);

    expect(cVal).toBe(680_000);
    expect(gVal).toBeLessThan(cVal);
    expect(fVal).toBeLessThan(gVal);
    expect(cVal % 5_000).toBe(0);
    expect(gVal % 5_000).toBe(0);
    expect(fVal % 5_000).toBe(0);
  });
});
