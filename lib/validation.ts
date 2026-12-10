import type { CheckoutDetails } from '@/types';

export const LIMITS = { name: 80, phone: 20, address: 200, notes: 500, message: 1000 } as const;

/** Strips control characters and trims; used for everything that goes into a WhatsApp message. */
export function cleanText(value: string, max: number): string {
  // eslint-disable-next-line no-control-regex
  return value.replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, '').trim().slice(0, max);
}

/** Accepts Albanian and international numbers: 7–15 digits, optional leading +. */
export function isValidPhone(value: string): boolean {
  const compact = value.replace(/[\s().-]/g, '');
  return /^\+?\d{7,15}$/.test(compact);
}

export type CheckoutErrors = Partial<Record<'fullName' | 'phone' | 'address' | 'notes', true>>;

export function validateCheckout(d: CheckoutDetails): CheckoutErrors {
  const errors: CheckoutErrors = {};
  if (cleanText(d.fullName, LIMITS.name).replace(/[^\p{L}]/gu, '').length < 3) errors.fullName = true;
  if (!isValidPhone(d.phone)) errors.phone = true;
  if (d.method === 'delivery' && cleanText(d.address, LIMITS.address).length < 6) errors.address = true;
  if (d.notes.length > LIMITS.notes) errors.notes = true;
  return errors;
}
