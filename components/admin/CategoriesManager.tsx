'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import { ArrowDown, ArrowUp, Loader2, Pencil, Plus, Save, Trash2, X } from 'lucide-react';
import { deleteCategory, moveCategory, saveCategory } from '@/lib/admin/actions';
import type { AdminCategoryRow } from '@/lib/admin/queries';
import type { CategoryInput } from '@/lib/admin/types';
import { adminButton, Bilingual, Toggle, useToast } from './ui';

const empty = (sort: number): CategoryInput => ({ id: '', slug_sq: '', slug_en: '', name_sq: '', name_en: '', description_sq: '', description_en: '', is_pizza: true, sort_order: sort });

export function CategoriesManager({ categories, counts }: { categories: AdminCategoryRow[]; counts: Record<string, number> }) {
  const router = useRouter();
  const toast = useToast();
  const [editing, setEditing] = useState<CategoryInput | null>(null);
  const [pending, start] = useTransition();

  const toInput = (c: AdminCategoryRow): CategoryInput => ({
    id: c.id, slug_sq: c.slug_sq, slug_en: c.slug_en, name_sq: c.name_sq, name_en: c.name_en,
    description_sq: c.description_sq ?? '', description_en: c.description_en ?? '', is_pizza: c.is_pizza, sort_order: c.sort_order,
  });

  const run = (fn: () => Promise<{ ok: boolean; error?: string; message?: string }>, after?: () => void) =>
    start(async () => {
      const res = await fn();
      if (!res.ok) return toast('error', res.error ?? 'Gabim.');
      if (res.message) toast('success', res.message);
      after?.();
      router.refresh();
    });

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <button type="button" className={adminButton.primary} onClick={() => setEditing(empty((categories.at(-1)?.sort_order ?? 0) + 1))}>
          <Plus className="size-4" aria-hidden />Shto kategori
        </button>
      </div>

      {editing ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            run(() => saveCategory(editing), () => setEditing(null));
          }}
          className="space-y-5 rounded-2xl bg-white p-6 shadow-card ring-2 ring-tomato-600/20"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-sans text-base font-semibold">{editing.id ? `Ndrysho: ${editing.name_sq}` : 'Kategori e re'}</h2>
            <button type="button" onClick={() => setEditing(null)} className={adminButton.ghost} aria-label="Mbyll"><X className="size-4" aria-hidden /></button>
          </div>
          <Bilingual label="Emri" sq={editing.name_sq} en={editing.name_en} onSq={(v) => setEditing({ ...editing, name_sq: v })} onEn={(v) => setEditing({ ...editing, name_en: v })} maxLength={60} placeholderSq="p.sh. Pica Klasike" placeholderEn="e.g. Classic Pizzas" />
          <Bilingual label="Përshkrimi" hint="Shfaqet nën titullin e kategorisë në meny." sq={editing.description_sq} en={editing.description_en} onSq={(v) => setEditing({ ...editing, description_sq: v })} onEn={(v) => setEditing({ ...editing, description_en: v })} maxLength={300} />
          <Toggle checked={editing.is_pizza} onChange={(v) => setEditing({ ...editing, is_pizza: v })} label="Kategori picash" description="Produktet e reja në këtë kategori marrin automatikisht 4 madhësitë e picës." />
          <div className="flex justify-end gap-2">
            <button type="button" className={adminButton.secondary} onClick={() => setEditing(null)}>Anulo</button>
            <button type="submit" disabled={pending} className={adminButton.primary}>
              {pending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Save className="size-4" aria-hidden />}Ruaj
            </button>
          </div>
        </form>
      ) : null}

      <ul className="divide-y divide-beige-200 rounded-2xl bg-white shadow-card ring-1 ring-ink/5">
        {categories.map((c, i) => (
          <li key={c.id} className="flex flex-wrap items-center gap-3 px-4 py-4 sm:px-6">
            <div className="flex flex-col">
              <button type="button" disabled={i === 0 || pending} onClick={() => run(() => moveCategory(c.id, 'up'))} className={adminButton.ghost} aria-label={`Lëviz lart: ${c.name_sq}`}><ArrowUp className="size-4" aria-hidden /></button>
              <button type="button" disabled={i === categories.length - 1 || pending} onClick={() => run(() => moveCategory(c.id, 'down'))} className={adminButton.ghost} aria-label={`Lëviz poshtë: ${c.name_sq}`}><ArrowDown className="size-4" aria-hidden /></button>
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-semibold">{c.name_sq} <span className="font-normal text-ink-muted">· {c.name_en}</span></p>
              <p className="mt-0.5 text-sm text-ink-muted">
                <Link href={`/admin/products/?cat=${encodeURIComponent(c.id)}`} className="hover:underline">{counts[c.id] ?? 0} produkte</Link>
                {c.is_pizza ? ' · pica' : ''}
              </p>
            </div>
            <div className="flex gap-1">
              <button type="button" onClick={() => setEditing(toInput(c))} className={adminButton.ghost}><Pencil className="size-4" aria-hidden />Ndrysho</button>
              <button
                type="button"
                onClick={() => {
                  if (window.confirm(`Ta fshij kategorinë “${c.name_sq}”?`)) run(() => deleteCategory(c.id));
                }}
                className={`${adminButton.ghost} hover:text-tomato-700`}
                aria-label={`Fshi ${c.name_sq}`}
              >
                <Trash2 className="size-4" aria-hidden />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
