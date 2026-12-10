import type { LocalizedString, ProductSize } from '@/types';

export const pizzaSizeDefs: { id: string; label: LocalizedString; detail: string }[] = [
  { id: 's', label: { sq: 'E vogël', en: 'Small' }, detail: '26 cm' },
  { id: 'm', label: { sq: 'Mesatare', en: 'Medium' }, detail: '30 cm' },
  { id: 'l', label: { sq: 'E madhe', en: 'Large' }, detail: '36 cm' },
  { id: 'xl', label: { sq: 'Familjare', en: 'Family' }, detail: '45 cm' },
];

/** Builds the four pizza sizes from a price tuple [small, medium, large, family] in ALL. */
export function pizzaSizes(prices: [number, number, number, number]): ProductSize[] {
  return pizzaSizeDefs.map((def, i) => ({ ...def, price: prices[i]! }));
}

export function singleSize(price: number, detail?: string, label: LocalizedString = { sq: 'Porcion', en: 'Portion' }): ProductSize[] {
  return [{ id: 'std', label, detail, price }];
}
