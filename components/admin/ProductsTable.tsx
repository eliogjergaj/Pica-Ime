'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState, useTransition } from 'react';
import { Pencil, Search, Trash2 } from 'lucide-react';
import { deleteProduct, setProductFlag } from '@/lib/admin/actions';
import { formatPrice } from '@/lib/format';
import { adminButton, inputClass, Switch, useToast } from './ui';

interface Row {
  id: string;
  name: string;
  image: string;
  categoryId: string;
  minPrice: number;
  sizes: number;
  available: boolean;
  featured: boolean;
}

const norm = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

export function ProductsTable({ products, categories, initialCategory = 'all' }: { products: Row[]; categories: { id: string; name: string }[]; initialCategory?: string }) {
  const toast = useToast();
  const [rows, setRows] = useState(products);
  const [q, setQ] = useState('');
  const [cat, setCat] = useState(initialCategory);
  const [, start] = useTransition();
  const catName = useMemo(() => new Map(categories.map((c) => [c.id, c.name])), [categories]);

  const visible = rows.filter((r) => (cat === 'all' || r.categoryId === cat) && (!q || norm(r.name).includes(norm(q))));

  const flag = (id: string, field: 'available' | 'featured', value: boolean) => {
    setRows((all) => all.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
    start(async () => {
      const res = await setProductFlag(id, field, value);
      if (!res.ok) {
        setRows((all) => all.map((r) => (r.id === id ? { ...r, [field]: !value } : r)));
        toast('error', res.error);
      } else {
        toast('success', field === 'available' ? (value ? 'Produkti u shfaq në meny.' : 'Produkti u fsheh nga menyja.') : value ? 'U shtua te të preferuarat.' : 'U hoq nga të preferuarat.');
      }
    });
  };

  const remove = (row: Row) => {
    if (!window.confirm(`Ta fshij “${row.name}” përgjithmonë? Ky veprim nuk kthehet pas.\n\nKëshillë: nëse produkti ka mbaruar përkohësisht, thjesht fikeni çelësin “Në meny”.`)) return;
    start(async () => {
      const res = await deleteProduct(row.id);
      if (res.ok) {
        setRows((all) => all.filter((r) => r.id !== row.id));
        toast('success', res.message ?? 'U fshi.');
      } else toast('error', res.error);
    });
  };

  return (
    <div className="rounded-2xl bg-white shadow-card ring-1 ring-ink/5">
      <div className="flex flex-col gap-3 border-b border-beige-200 p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-ink-muted" aria-hidden />
          <label htmlFor="admin-search" className="sr-only">Kërko produkt</label>
          <input id="admin-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Kërko produkt…" className={`${inputClass} pl-10`} />
        </div>
        <label htmlFor="admin-cat" className="sr-only">Kategoria</label>
        <select id="admin-cat" value={cat} onChange={(e) => setCat(e.target.value)} className={`${inputClass} sm:w-56`}>
          <option value="all">Të gjitha kategoritë</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm">
          <thead className="text-left text-xs font-semibold tracking-wide text-ink-muted uppercase">
            <tr className="border-b border-beige-200">
              <th className="px-4 py-3">Produkti</th>
              <th className="px-4 py-3">Kategoria</th>
              <th className="px-4 py-3">Çmimi nga</th>
              <th className="px-4 py-3 text-center">Në meny</th>
              <th className="px-4 py-3 text-center">Në kryefaqe</th>
              <th className="px-4 py-3 text-right"><span className="sr-only">Veprime</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-beige-200">
            {visible.map((r) => (
              <tr key={r.id} className={r.available ? '' : 'bg-cream/60'}>
                <td className="px-4 py-3">
                  <Link href={`/admin/products/${encodeURIComponent(r.id)}/`} className="flex items-center gap-3 font-semibold hover:text-tomato-700">
                    <span className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-beige-200">
                      <Image src={r.image} alt="" fill sizes="48px" className={`object-cover ${r.available ? '' : 'opacity-50 grayscale'}`} />
                    </span>
                    <span>
                      {r.name}
                      {!r.available ? <span className="ml-2 rounded-md bg-beige-200 px-1.5 py-0.5 text-[0.65rem] font-bold text-ink-soft uppercase">E fshehur</span> : null}
                    </span>
                  </Link>
                </td>
                <td className="px-4 py-3 text-ink-soft">{catName.get(r.categoryId) ?? r.categoryId}</td>
                <td className="px-4 py-3 tabular-nums">{formatPrice(r.minPrice, 'sq')}<span className="ml-1 text-xs text-ink-muted">({r.sizes} madhësi)</span></td>
                <td className="px-4 py-3 text-center"><Switch checked={r.available} onChange={(v) => flag(r.id, 'available', v)} label={`${r.name}: në meny`} /></td>
                <td className="px-4 py-3 text-center"><Switch checked={r.featured} onChange={(v) => flag(r.id, 'featured', v)} label={`${r.name}: në kryefaqe`} /></td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-1">
                    <Link href={`/admin/products/${encodeURIComponent(r.id)}/`} className={adminButton.ghost}><Pencil className="size-4" aria-hidden />Ndrysho</Link>
                    <button type="button" onClick={() => remove(r)} className={`${adminButton.ghost} hover:text-tomato-700`} aria-label={`Fshi ${r.name}`}><Trash2 className="size-4" aria-hidden /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {visible.length === 0 ? <p className="px-4 py-10 text-center text-sm text-ink-muted">Nuk u gjet asnjë produkt.</p> : null}
      </div>
    </div>
  );
}
