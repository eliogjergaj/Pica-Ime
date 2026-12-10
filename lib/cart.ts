import type { RestaurantSettings } from '@/config/restaurant';
import type { CartLine, CatalogIndex, FulfilmentMethod, ResolvedCartLine } from '@/types';

export const MAX_QUANTITY = 30;
export const CART_STORAGE_KEY = 'pica-ime-cart-v1';

export const lineKey = (l: Pick<CartLine, 'kind' | 'refId' | 'sizeId'>) => `${l.kind}:${l.refId}:${l.sizeId ?? '-'}`;

/** Resolves stored lines against the live catalog. Unknown products/sizes are dropped, prices come from the catalog. */
export function resolveLines(lines: CartLine[], catalog: CatalogIndex): ResolvedCartLine[] {
  const out: ResolvedCartLine[] = [];
  for (const line of lines) {
    const entry = catalog[`${line.kind}:${line.refId}`];
    if (!entry) continue;
    let unitPrice: number;
    let sizeLabel: string | null = null;
    if (entry.sizes) {
      const size = entry.sizes.find((s) => s.id === line.sizeId);
      if (!size) continue;
      unitPrice = size.price;
      sizeLabel = entry.sizes.length > 1 || entry.kind === 'product' ? size.label : null;
    } else {
      unitPrice = entry.price ?? 0;
    }
    out.push({ ...line, key: lineKey(line), name: entry.name, image: entry.image, sizeLabel, unitPrice, lineTotal: unitPrice * line.quantity });
  }
  return out;
}

export interface Totals {
  subtotal: number;
  deliveryFee: number;
  total: number;
  itemCount: number;
  freeDeliveryRemaining: number;
  meetsMinimum: boolean;
}

export function computeTotals(lines: ResolvedCartLine[], method: FulfilmentMethod, delivery: RestaurantSettings['delivery']): Totals {
  const subtotal = lines.reduce((sum, l) => sum + l.lineTotal, 0);
  const itemCount = lines.reduce((sum, l) => sum + l.quantity, 0);
  const { fee, freeFrom, minimumOrder } = delivery;
  const isDelivery = method === 'delivery';
  const deliveryFee = isDelivery && subtotal > 0 && subtotal < freeFrom ? fee : 0;
  return {
    subtotal,
    deliveryFee,
    total: subtotal + deliveryFee,
    itemCount,
    freeDeliveryRemaining: Math.max(0, freeFrom - subtotal),
    meetsMinimum: !isDelivery || subtotal >= minimumOrder,
  };
}

/** Validates data read from localStorage (it can be stale or tampered with). */
export function sanitizeStoredLines(raw: unknown): CartLine[] {
  if (!Array.isArray(raw)) return [];
  const merged = new Map<string, CartLine>();
  for (const item of raw.slice(0, 100)) {
    if (!item || typeof item !== 'object') continue;
    const { kind, refId, sizeId, quantity } = item as Record<string, unknown>;
    if ((kind !== 'product' && kind !== 'offer') || typeof refId !== 'string' || refId.length > 80) continue;
    if (sizeId !== null && typeof sizeId !== 'string') continue;
    const q = Math.floor(Number(quantity));
    if (!Number.isFinite(q) || q < 1) continue;
    const line: CartLine = { kind, refId, sizeId: (sizeId as string | null) ?? null, quantity: Math.min(q, MAX_QUANTITY) };
    const k = lineKey(line);
    const existing = merged.get(k);
    merged.set(k, existing ? { ...existing, quantity: Math.min(existing.quantity + line.quantity, MAX_QUANTITY) } : line);
  }
  return [...merged.values()];
}
