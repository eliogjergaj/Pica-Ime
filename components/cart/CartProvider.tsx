'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { CART_STORAGE_KEY, MAX_QUANTITY, computeTotals, lineKey, resolveLines, sanitizeStoredLines, type Totals } from '@/lib/cart';
import { useSettings } from '@/components/providers/SettingsProvider';
import type { CartItemKind, CartLine, CatalogIndex, FulfilmentMethod, ResolvedCartLine } from '@/types';

interface CartContextValue {
  lines: ResolvedCartLine[];
  totals: Totals;
  method: FulfilmentMethod;
  setMethod: (m: FulfilmentMethod) => void;
  hydrated: boolean;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  add: (item: { kind: CartItemKind; refId: string; sizeId: string | null; quantity?: number }) => void;
  setQuantity: (key: string, quantity: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  /** Last added item name, used for the confirmation toast. */
  lastAdded: { name: string; at: number } | null;
}

const CartContext = createContext<CartContextValue | null>(null);

interface Stored {
  lines: CartLine[];
  method: FulfilmentMethod;
}

function readStorage(): Stored {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return { lines: [], method: 'delivery' };
    const parsed = JSON.parse(raw) as { lines?: unknown; method?: unknown };
    return {
      lines: sanitizeStoredLines(parsed.lines),
      method: parsed.method === 'pickup' ? 'pickup' : 'delivery',
    };
  } catch {
    return { lines: [], method: 'delivery' };
  }
}

export function CartProvider({ catalog, children }: { catalog: CatalogIndex; children: ReactNode }) {
  const [rawLines, setRawLines] = useState<CartLine[]>([]);
  const [method, setMethod] = useState<FulfilmentMethod>('delivery');
  const [hydrated, setHydrated] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [lastAdded, setLastAdded] = useState<{ name: string; at: number } | null>(null);
  const skipNextWrite = useRef(false);
  const { delivery } = useSettings();

  // Load once on mount, then keep tabs in sync.
  useEffect(() => {
    const stored = readStorage();
    setRawLines(stored.lines);
    setMethod(stored.method);
    setHydrated(true);
    const onStorage = (e: StorageEvent) => {
      if (e.key !== CART_STORAGE_KEY) return;
      const next = readStorage();
      skipNextWrite.current = true;
      setRawLines(next.lines);
      setMethod(next.method);
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    if (skipNextWrite.current) {
      skipNextWrite.current = false;
      return;
    }
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify({ lines: rawLines, method } satisfies Stored));
    } catch {
      /* storage full or disabled – cart still works for this session */
    }
  }, [rawLines, method, hydrated]);

  const lines = useMemo(() => resolveLines(rawLines, catalog), [rawLines, catalog]);
  const totals = useMemo(() => computeTotals(lines, method, delivery), [lines, method, delivery]);

  const add: CartContextValue['add'] = useCallback(
    ({ kind, refId, sizeId, quantity = 1 }) => {
      const entry = catalog[`${kind}:${refId}`];
      if (!entry) return;
      const q = Math.max(1, Math.min(MAX_QUANTITY, Math.floor(quantity)));
      setRawLines((prev) => {
        const key = lineKey({ kind, refId, sizeId });
        const existing = prev.find((l) => lineKey(l) === key);
        if (existing) return prev.map((l) => (l === existing ? { ...l, quantity: Math.min(MAX_QUANTITY, l.quantity + q) } : l));
        return [...prev, { kind, refId, sizeId, quantity: q }];
      });
      setLastAdded({ name: entry.name, at: Date.now() });
    },
    [catalog],
  );

  const setQuantity = useCallback((key: string, quantity: number) => {
    setRawLines((prev) =>
      quantity < 1
        ? prev.filter((l) => lineKey(l) !== key)
        : prev.map((l) => (lineKey(l) === key ? { ...l, quantity: Math.min(MAX_QUANTITY, Math.floor(quantity)) } : l)),
    );
  }, []);

  const remove = useCallback((key: string) => setRawLines((prev) => prev.filter((l) => lineKey(l) !== key)), []);
  const clear = useCallback(() => setRawLines([]), []);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo<CartContextValue>(
    () => ({ lines, totals, method, setMethod, hydrated, isOpen, open, close, add, setQuantity, remove, clear, lastAdded }),
    [lines, totals, method, hydrated, isOpen, open, close, add, setQuantity, remove, clear, lastAdded],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}
