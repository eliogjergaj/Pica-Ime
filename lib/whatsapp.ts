import { whatsappLink } from '@/config/restaurant';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries/sq';
import type { CheckoutDetails, ResolvedCartLine } from '@/types';
import type { Totals } from './cart';
import { formatPrice } from './format';
import { fill } from './i18n';
import { cleanText, LIMITS } from './validation';

type WaDict = Pick<Dictionary, 'whatsapp' | 'cart'>;

/** Builds the plain-text order message (WhatsApp supports *bold* formatting). */
export function buildOrderMessage(
  locale: Locale,
  dict: WaDict,
  details: CheckoutDetails,
  lines: ResolvedCartLine[],
  totals: Totals,
  restaurantName: string,
): string {
  const t = dict.whatsapp;
  const price = (n: number) => formatPrice(n, locale);
  const out: string[] = [];

  out.push(`*${fill(t.header, { restaurant: restaurantName })}*`, '');
  out.push(`*${t.customer}*`);
  out.push(`${t.name}: ${cleanText(details.fullName, LIMITS.name)}`);
  out.push(`${t.phone}: ${cleanText(details.phone, LIMITS.phone)}`);
  out.push(`${t.method}: ${details.method === 'delivery' ? t.delivery : t.pickup}`);
  if (details.method === 'delivery') out.push(`${t.address}: ${cleanText(details.address, LIMITS.address)}`);
  out.push('', `*${t.items}*`);

  lines.forEach((l, i) => {
    const label = l.kind === 'offer' ? `${dict.cart.offerLabel}: ${l.name}` : l.name;
    const size = l.sizeLabel ? ` (${l.sizeLabel})` : '';
    out.push(`${i + 1}. ${label}${size}`);
    out.push(`   ${l.quantity} × ${price(l.unitPrice)} = ${price(l.lineTotal)}`);
  });

  out.push('');
  out.push(`${t.subtotal}: ${price(totals.subtotal)}`);
  if (details.method === 'delivery') {
    out.push(`${t.deliveryFee}: ${totals.deliveryFee === 0 ? t.free : price(totals.deliveryFee)}`);
  }
  out.push(`*${t.total}: ${price(totals.total)}*`);

  const notes = cleanText(details.notes, LIMITS.notes);
  if (notes) out.push('', `*${t.notes}*`, notes);

  out.push('', t.footer);
  return out.join('\n');
}

export function buildOrderLink(whatsappNumber: string, message: string): string {
  return whatsappLink(whatsappNumber, message);
}
