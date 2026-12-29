import { STORE_INFO } from '@/config/store';
import { formatNaira } from './money';

const WA_BASE = `https://wa.me/${STORE_INFO.whatsappDigits}`;

function buildUrl(message: string): string {
  return `${WA_BASE}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralChatUrl(topic?: string): string {
  const line = topic
    ? `Hi ${STORE_INFO.ownerPushName} (${STORE_INFO.brandName}), I would like to ask about: ${topic}.`
    : `Hi ${STORE_INFO.ownerPushName} (${STORE_INFO.brandName}), I visited your storefront and would like to check available gadgets today.`;
  return buildUrl(line);
}

export interface ProductOrderPayload {
  name: string;
  conditionLabel: string;
  storageLabel?: string;
  colorName?: string;
  priceNaira: number;
  batteryHealth?: string;
  requestLiveProof?: boolean;
}

export function buildProductOrderUrl(payload: ProductOrderPayload): string {
  const lines = [
    `Hi ${STORE_INFO.ownerPushName} (${STORE_INFO.brandName}), I'm interested in this device:`,
    `• Model: ${payload.name}`,
    `• Condition: ${payload.conditionLabel}`,
  ];
  if (payload.storageLabel) lines.push(`• Storage: ${payload.storageLabel}`);
  if (payload.colorName) lines.push(`• Finish: ${payload.colorName}`);
  if (payload.batteryHealth) lines.push(`• Listed Battery Health: ${payload.batteryHealth}`);
  lines.push(`• Indicative Price Seen: ${formatNaira(payload.priceNaira)}`);
  if (payload.requestLiveProof) {
    lines.push('• Request: Please share a live video, Battery Health (if UK-used) & IMEI check.');
  }
  lines.push('Is this available right now and what is your best live price?');
  return buildUrl(lines.join('\n'));
}

export interface SwapRequestPayload {
  currentDevice: string;
  currentStorage: string;
  currentCondition: string;
  targetDevice: string;
  targetStorage: string;
  estimatedCreditNaira: number;
  estimatedTopUpNaira: number;
}

export function buildSwapRequestUrl(payload: SwapRequestPayload): string {
  const lines = [
    `Hi ${STORE_INFO.ownerPushName} (${STORE_INFO.brandName}), I want to SWAP my phone:`,
    `• Current Phone: ${payload.currentDevice} (${payload.currentStorage})`,
    `• Condition: ${payload.currentCondition}`,
    `• Target Upgrade: ${payload.targetDevice} (${payload.targetStorage})`,
    `• Est. Trade-In Credit: ${formatNaira(payload.estimatedCreditNaira)}`,
    `• Est. Balance to Top Up: ${formatNaira(payload.estimatedTopUpNaira)}`,
    'Please confirm final swap valuation — I can send clear photos & Battery Health now.',
  ];
  return buildUrl(lines.join('\n'));
}

export interface BagOrderItem {
  name: string;
  conditionLabel: string;
  storageLabel?: string;
  colorName?: string;
  quantity: number;
  unitPriceNaira: number;
}

export function buildBagOrderUrl(items: ReadonlyArray<BagOrderItem>, totalNaira: number): string {
  const lines = [
    `Hi ${STORE_INFO.ownerPushName} (${STORE_INFO.brandName}), I'd like to confirm this order inquiry:`,
    '',
  ];
  items.forEach((item, idx) => {
    const spec = [item.conditionLabel, item.storageLabel, item.colorName]
      .filter(Boolean)
      .join(' · ');
    lines.push(
      `${idx + 1}. ${item.name} × ${item.quantity} — ${formatNaira(item.unitPriceNaira * item.quantity)}`,
    );
    if (spec) lines.push(`   (${spec})`);
  });
  lines.push('');
  lines.push(`Indicative Total: ${formatNaira(totalNaira)}`);
  lines.push('Please confirm live availability, total price & delivery/pickup options.');
  return buildUrl(lines.join('\n'));
}

export function buildUpgradeInquiryUrl(preferredModel?: string): string {
  const modelLine = preferredModel ? ` toward a ${preferredModel}` : '';
  return buildUrl(
    `Hi ${STORE_INFO.ownerPushName} (${STORE_INFO.brandName}), I'd like to ask about your Upgrade & flexible payment / swap options${modelLine}.`,
  );
}
