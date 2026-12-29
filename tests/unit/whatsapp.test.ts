import { describe, expect, it } from 'vitest';
import { buildBagOrderUrl, buildProductOrderUrl, buildSwapRequestUrl } from '@/lib/whatsapp';

describe('WhatsApp deep link builders', () => {
  it('routes every order straight to +2348085947887 with formatted details', () => {
    const url = buildProductOrderUrl({
      name: 'iPhone 18 Pro',
      conditionLabel: 'Brand New',
      storageLabel: '512GB',
      colorName: 'Burgundy',
      priceNaira: 2_950_000,
      requestLiveProof: true,
    });
    expect(url).toContain('https://wa.me/2348085947887?text=');
    const decoded = decodeURIComponent(url.split('text=')[1]);
    expect(decoded).toContain('Hi Uc (FAAGO GADGETS)');
    expect(decoded).toContain('iPhone 18 Pro');
    expect(decoded).toContain('Burgundy');
    expect(decoded).toContain('512GB');
    expect(decoded).toContain('₦2,950,000');
    expect(decoded).toContain('IMEI');
  });

  it('formats swap request URL cleanly', () => {
    const url = buildSwapRequestUrl({
      currentDevice: 'iPhone 13 Pro Max',
      currentStorage: '256GB',
      currentCondition: 'Clean (Grade A+)',
      targetDevice: 'iPhone 18 Pro Max',
      targetStorage: '256GB',
      estimatedCreditNaira: 680_000,
      estimatedTopUpNaira: 2_170_000,
    });
    const decoded = decodeURIComponent(url.split('text=')[1]);
    expect(decoded).toContain('SWAP');
    expect(decoded).toContain('iPhone 13 Pro Max');
    expect(decoded).toContain('₦2,170,000');
  });

  it('formats itemized inquiry bag message', () => {
    const url = buildBagOrderUrl(
      [
        {
          name: 'iPhone 18 Pro',
          conditionLabel: 'Brand New',
          storageLabel: '256GB',
          colorName: 'Glacier',
          quantity: 1,
          unitPriceNaira: 2_550_000,
        },
        {
          name: 'Apple 20W USB-C Power Adapter',
          conditionLabel: 'Brand New (Original)',
          quantity: 2,
          unitPriceNaira: 35_000,
        },
      ],
      2_620_000,
    );
    const decoded = decodeURIComponent(url.split('text=')[1]);
    expect(decoded).toContain('1. iPhone 18 Pro × 1 — ₦2,550,000');
    expect(decoded).toContain('2. Apple 20W USB-C Power Adapter × 2 — ₦70,000');
    expect(decoded).toContain('Indicative Total: ₦2,620,000');
  });
});
