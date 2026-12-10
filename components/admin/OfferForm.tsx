'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import { Loader2, Save } from 'lucide-react';
import { saveOffer } from '@/lib/admin/actions';
import type { OfferInput } from '@/lib/admin/types';
import { ImageUpload } from './ImageUpload';
import { adminButton, Bilingual, Card, linesToList, TextInput, Toggle, useToast } from './ui';

export function OfferForm({ initial, isNew, supabase }: { initial: OfferInput; isNew: boolean; supabase: { url: string; key: string } | null }) {
  const router = useRouter();
  const toast = useToast();
  const [o, setO] = useState<OfferInput>(initial);
  const [incSq, setIncSq] = useState(initial.includes_sq.join('\n'));
  const [incEn, setIncEn] = useState(initial.includes_en.join('\n'));
  const [pending, start] = useTransition();
  const set = <K extends keyof OfferInput>(k: K, v: OfferInput[K]) => setO((p) => ({ ...p, [k]: v }));

  const submit = () =>
    start(async () => {
      const res = await saveOffer({ ...o, includes_sq: linesToList(incSq), includes_en: linesToList(incEn) });
      if (!res.ok) return toast('error', res.error);
      toast('success', res.message ?? 'U ruajt.');
      if (isNew) router.push('/admin/offers/');
      else router.refresh();
    });

  const saving = o.original_price && o.price && o.original_price > o.price ? Math.round((1 - o.price / o.original_price) * 100) : null;

  return (
    <form onSubmit={(e) => { e.preventDefault(); submit(); }} className="space-y-6 pb-28">
      <Card title="Oferta">
        <div className="space-y-6">
          <Bilingual label="Titulli" sq={o.title_sq} en={o.title_en} onSq={(v) => set('title_sq', v)} onEn={(v) => set('title_en', v)} maxLength={80} placeholderSq="p.sh. Oferta Familjare" placeholderEn="e.g. Family Deal" />
          <Bilingual label="Përshkrimi" sq={o.description_sq} en={o.description_en} onSq={(v) => set('description_sq', v)} onEn={(v) => set('description_en', v)} multiline rows={3} maxLength={600} />
          <Bilingual label="Çfarë përfshin" hint="Një element për çdo rresht." sq={incSq} en={incEn} onSq={setIncSq} onEn={setIncEn} multiline rows={4} placeholderSq={'2 pica familjare\n1 patate të skuqura\n1 Coca-Cola 1.5 L'} />
          <Bilingual label="Kushtet" hint="Opsionale: p.sh. ditët ose orët kur vlen oferta." sq={o.conditions_sq} en={o.conditions_en} onSq={(v) => set('conditions_sq', v)} onEn={(v) => set('conditions_en', v)} multiline rows={2} maxLength={400} />
          <Bilingual label="Etiketa mbi foto" hint="Tekst i shkurtër, p.sh. “Kurseni 20%” ose “Drekë”." sq={o.highlight_sq} en={o.highlight_en} onSq={(v) => set('highlight_sq', v)} onEn={(v) => set('highlight_en', v)} maxLength={30} />
        </div>
      </Card>

      <Card title="Fotoja">
        <ImageUpload value={o.image_url} onChange={(u) => set('image_url', u)} folder="offers" supabase={supabase} onError={(m) => toast('error', m)} />
      </Card>

      <Card title="Çmimi dhe periudha">
        <div className="grid gap-5 md:grid-cols-2">
          <TextInput label="Çmimi i ofertës (lekë)" type="number" min={1} step={10} required value={Number.isFinite(o.price) ? o.price : ''} onChange={(e) => set('price', e.target.value === '' ? NaN : Number(e.target.value))} />
          <TextInput
            label="Çmimi i rregullt (lekë)"
            hint={saving ? `Klienti kursen ${saving}%. Shfaqet i vizatuar.` : 'Opsional. Shfaqet i vizatuar pranë çmimit të ofertës.'}
            type="number"
            min={0}
            step={10}
            value={o.original_price ?? ''}
            onChange={(e) => set('original_price', e.target.value === '' ? null : Number(e.target.value))}
          />
          <TextInput label="Fillon më" hint="Lëreni bosh që të fillojë menjëherë." type="date" value={o.starts_at ?? ''} onChange={(e) => set('starts_at', e.target.value || null)} />
          <TextInput label="Mbaron më" hint="Lëreni bosh nëse nuk ka afat." type="date" value={o.ends_at ?? ''} onChange={(e) => set('ends_at', e.target.value || null)} />
          <TextInput label="Renditja" hint="Numri më i vogël shfaqet i pari." type="number" min={0} value={o.sort_order} onChange={(e) => set('sort_order', Number(e.target.value))} />
        </div>
        <div className="mt-5">
          <Toggle checked={o.active} onChange={(v) => set('active', v)} label="Oferta është aktive" description="Kur është e fikur, oferta nuk shfaqet në faqe." />
        </div>
      </Card>

      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-beige-200 bg-white/95 backdrop-blur lg:left-[260px]">
        <div className="mx-auto flex max-w-6xl items-center justify-end gap-2 px-5 py-3 sm:px-10">
          <Link href="/admin/offers/" className={adminButton.secondary}>Kthehu</Link>
          <button type="submit" disabled={pending} className={adminButton.primary}>
            {pending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Save className="size-4" aria-hidden />}
            {isNew ? 'Shto ofertën' : 'Ruaj ndryshimet'}
          </button>
        </div>
      </div>
    </form>
  );
}
