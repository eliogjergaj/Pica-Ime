'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useTransition } from 'react';
import { CalendarClock, Pencil, Trash2 } from 'lucide-react';
import { deleteOffer, setOfferActive } from '@/lib/admin/actions';
import { formatPrice } from '@/lib/format';
import { adminButton, Switch, useToast } from './ui';

interface Row { id: string; title: string; image: string; price: number; original: number | null; active: boolean; starts: string | null; ends: string | null }

const fmt = (d: string) => new Date(d).toLocaleDateString('sq-AL', { day: '2-digit', month: '2-digit', year: 'numeric' });

export function OffersTable({ offers }: { offers: Row[] }) {
  const toast = useToast();
  const [rows, setRows] = useState(offers);
  const [, start] = useTransition();
  const now = new Date().toISOString();

  const toggle = (id: string, active: boolean) => {
    setRows((all) => all.map((r) => (r.id === id ? { ...r, active } : r)));
    start(async () => {
      const res = await setOfferActive(id, active);
      if (!res.ok) {
        setRows((all) => all.map((r) => (r.id === id ? { ...r, active: !active } : r)));
        toast('error', res.error);
      } else toast('success', active ? 'Oferta u aktivizua.' : 'Oferta u çaktivizua.');
    });
  };

  if (!rows.length) return <p className="rounded-2xl bg-white p-10 text-center text-sm text-ink-muted shadow-card">Nuk ka ende oferta. Klikoni “Shto ofertë”.</p>;

  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {rows.map((r) => {
        const scheduled = r.active && ((r.starts && r.starts > now) || (r.ends && r.ends < now));
        return (
          <li key={r.id} className="flex gap-4 rounded-2xl bg-white p-4 shadow-card ring-1 ring-ink/5">
            <span className="relative size-24 shrink-0 overflow-hidden rounded-xl bg-beige-200">
              <Image src={r.image} alt="" fill sizes="96px" className={`object-cover ${r.active ? '' : 'opacity-50 grayscale'}`} />
            </span>
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex items-start justify-between gap-3">
                <Link href={`/admin/offers/${encodeURIComponent(r.id)}/`} className="font-semibold hover:text-tomato-700">{r.title}</Link>
                <Switch checked={r.active} onChange={(v) => toggle(r.id, v)} label={`${r.title}: aktive`} />
              </div>
              <p className="mt-1 text-sm tabular-nums">
                <strong className="text-tomato-700">{formatPrice(r.price, 'sq')}</strong>
                {r.original ? <span className="ml-2 text-ink-muted line-through">{formatPrice(r.original, 'sq')}</span> : null}
              </p>
              {r.starts || r.ends ? (
                <p className="mt-1 flex items-center gap-1.5 text-xs text-ink-muted">
                  <CalendarClock className="size-3.5" aria-hidden />
                  {r.starts ? fmt(r.starts) : '…'} – {r.ends ? fmt(r.ends) : '…'}
                </p>
              ) : null}
              <p className="mt-1 text-xs font-medium">
                {!r.active ? <span className="text-ink-muted">Joaktive: nuk shfaqet</span> : scheduled ? <span className="text-tomato-700">Aktive, por jashtë datave: nuk shfaqet tani</span> : <span className="text-olive-700">Shfaqet në faqe</span>}
              </p>
              <div className="mt-auto flex justify-end gap-1 pt-2">
                <Link href={`/admin/offers/${encodeURIComponent(r.id)}/`} className={adminButton.ghost}><Pencil className="size-4" aria-hidden />Ndrysho</Link>
                <button
                  type="button"
                  className={`${adminButton.ghost} hover:text-tomato-700`}
                  aria-label={`Fshi ${r.title}`}
                  onClick={() => {
                    if (!window.confirm(`Ta fshij ofertën “${r.title}” përgjithmonë?`)) return;
                    start(async () => {
                      const res = await deleteOffer(r.id);
                      if (res.ok) {
                        setRows((all) => all.filter((x) => x.id !== r.id));
                        toast('success', res.message ?? 'U fshi.');
                      } else toast('error', res.error);
                    });
                  }}
                >
                  <Trash2 className="size-4" aria-hidden />
                </button>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
