'use client';

import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import { Loader2, Plus, Save, Trash2 } from 'lucide-react';
import { saveSettings } from '@/lib/admin/actions';
import type { HoursInput, SettingsInput } from '@/lib/admin/types';
import { daysOfWeek } from '@/config/restaurant';
import { adminButton, Bilingual, Card, inputClass, TextInput, Toggle, useToast } from './ui';
import { cn } from '@/lib/cn';

const dayShort: Record<string, string> = { Monday: 'Hë', Tuesday: 'Ma', Wednesday: 'Më', Thursday: 'En', Friday: 'Pr', Saturday: 'Sh', Sunday: 'Di' };

export function SettingsForm({ initial }: { initial: SettingsInput }) {
  const router = useRouter();
  const toast = useToast();
  const [s, setS] = useState<SettingsInput>(initial);
  const [pending, start] = useTransition();
  const set = <K extends keyof SettingsInput>(k: K, v: SettingsInput[K]) => setS((p) => ({ ...p, [k]: v }));
  const setHour = (i: number, patch: Partial<HoursInput>) => set('opening_hours', s.opening_hours.map((h, j) => (j === i ? { ...h, ...patch } : h)));
  const num = (v: string) => (v === '' ? NaN : Number(v));

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        start(async () => {
          const res = await saveSettings(s);
          if (!res.ok) return toast('error', res.error);
          toast('success', res.message ?? 'U ruajt.');
          router.refresh();
        });
      }}
      className="space-y-6 pb-28"
    >
      <Card title="Restoranti">
        <div className="space-y-5">
          <TextInput label="Emri i restorantit" value={s.name} onChange={(e) => set('name', e.target.value)} maxLength={60} />
          <Bilingual label="Nëntitulli nën logo" sq={s.tagline_sq} en={s.tagline_en} onSq={(v) => set('tagline_sq', v)} onEn={(v) => set('tagline_en', v)} maxLength={60} />
          <Toggle
            checked={s.is_demo}
            onChange={(v) => set('is_demo', v)}
            label="Shfaq njoftimin “faqe demonstruese”"
            description="Fikeni sapo të keni vendosur adresën, telefonin dhe WhatsApp-in real."
          />
        </div>
      </Card>

      <Card title="Kontakti dhe porositë" description="Porositë nga faqja dërgohen në këtë numër WhatsApp.">
        <div className="grid gap-5 md:grid-cols-2">
          <TextInput label="Numri i WhatsApp" hint="Vetëm shifra, me prefiksin e shtetit, pa + dhe pa 0 në fillim. P.sh. 355691234567" inputMode="numeric" value={s.whatsapp_number} onChange={(e) => set('whatsapp_number', e.target.value)} required />
          <TextInput label="Telefoni (si shfaqet)" hint="P.sh. +355 69 123 4567" value={s.phone_display} onChange={(e) => set('phone_display', e.target.value)} required />
          <TextInput label="Telefoni për thirrje" hint="P.sh. +355691234567 (pa hapësira)" value={s.phone_e164} onChange={(e) => set('phone_e164', e.target.value)} required />
          <TextInput label="Email" type="email" value={s.email} onChange={(e) => set('email', e.target.value)} />
        </div>
        {s.whatsapp_number ? (
          <a href={`https://wa.me/${s.whatsapp_number.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm font-semibold text-olive-700 underline">
            Provo numrin e WhatsApp →
          </a>
        ) : null}
      </Card>

      <Card title="Adresa dhe harta">
        <div className="grid gap-5 md:grid-cols-2">
          <TextInput label="Rruga dhe numri" value={s.street} onChange={(e) => set('street', e.target.value)} required className="md:col-span-2" />
          <TextInput label="Qyteti (shqip)" value={s.city_sq} onChange={(e) => set('city_sq', e.target.value)} required />
          <TextInput label="Qyteti (anglisht)" value={s.city_en} onChange={(e) => set('city_en', e.target.value)} />
          <TextInput label="Kodi postar" value={s.postal_code} onChange={(e) => set('postal_code', e.target.value)} />
          <TextInput label="Niveli i çmimeve" hint="Për Google: $ (lirë) deri $$$$ (shtrenjtë)." value={s.price_range} onChange={(e) => set('price_range', e.target.value)} maxLength={4} />
          <TextInput label="Gjerësia gjeografike (latitude)" type="number" step="any" value={Number.isFinite(s.latitude) ? s.latitude : ''} onChange={(e) => set('latitude', num(e.target.value))} />
          <TextInput label="Gjatësia gjeografike (longitude)" type="number" step="any" value={Number.isFinite(s.longitude) ? s.longitude : ''} onChange={(e) => set('longitude', num(e.target.value))} />
        </div>
        <p className="mt-3 text-xs text-ink-muted">
          Si t’i gjeni koordinatat: hapni Google Maps, klikoni me të djathtën mbi restorantin dhe klikoni numrat që shfaqen (p.sh. 41.3275, 19.8187). I pari është latitude, i dyti longitude.
        </p>
      </Card>

      <Card title="Orari i punës" description="Gruponi ditët me të njëjtin orar. Për “deri në mesnatë” shkruani 00:00.">
        <div className="space-y-4">
          {s.opening_hours.map((h, i) => (
            <div key={i} className="rounded-xl border border-beige-200 p-4">
              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Ditët">
                {daysOfWeek.map((d) => {
                  const on = h.days.includes(d);
                  return (
                    <button
                      key={d}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setHour(i, { days: on ? h.days.filter((x) => x !== d) : daysOfWeek.filter((x) => x === d || h.days.includes(x)) })}
                      className={cn('h-9 min-w-11 rounded-lg border px-2 text-sm font-semibold transition', on ? 'border-ink bg-ink text-white' : 'border-beige-300 bg-white text-ink-soft hover:border-ink/40')}
                    >
                      {dayShort[d]}
                    </button>
                  );
                })}
                <button type="button" onClick={() => set('opening_hours', s.opening_hours.filter((_, j) => j !== i))} disabled={s.opening_hours.length === 1} className={`${adminButton.ghost} ml-auto hover:text-tomato-700`} aria-label="Hiq rreshtin">
                  <Trash2 className="size-4" aria-hidden />
                </button>
              </div>
              <div className="mt-3 grid gap-3 md:grid-cols-[1fr_1fr_120px_120px]">
                <input aria-label="Emërtimi në shqip" placeholder="p.sh. E hënë – E enjte" value={h.label_sq} onChange={(e) => setHour(i, { label_sq: e.target.value })} className={inputClass} maxLength={40} />
                <input aria-label="Emërtimi në anglisht" placeholder="e.g. Monday – Thursday" value={h.label_en} onChange={(e) => setHour(i, { label_en: e.target.value })} className={inputClass} maxLength={40} />
                <input aria-label="Hapet" type="time" value={h.opens} onChange={(e) => setHour(i, { opens: e.target.value })} className={inputClass} />
                <input aria-label="Mbyllet" type="time" value={h.closes} onChange={(e) => setHour(i, { closes: e.target.value })} className={inputClass} />
              </div>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => set('opening_hours', [...s.opening_hours, { days: [], label_sq: '', label_en: '', opens: '11:00', closes: '23:00' }])}
          className={`${adminButton.ghost} mt-3`}
          disabled={s.opening_hours.length >= 7}
        >
          <Plus className="size-4" aria-hidden />Shto rresht
        </button>
      </Card>

      <Card title="Dërgesa" description="Përdoret në shportë, në porosi dhe në mesazhin e WhatsApp.">
        <div className="grid gap-5 md:grid-cols-3">
          <TextInput label="Tarifa e dërgesës (lekë)" type="number" min={0} step={10} value={Number.isFinite(s.delivery_fee) ? s.delivery_fee : ''} onChange={(e) => set('delivery_fee', num(e.target.value))} />
          <TextInput label="Dërgesë falas nga (lekë)" hint="0 = gjithmonë falas" type="number" min={0} step={100} value={Number.isFinite(s.free_delivery_from) ? s.free_delivery_from : ''} onChange={(e) => set('free_delivery_from', num(e.target.value))} />
          <TextInput label="Porosia minimale (lekë)" hint="Vetëm për dërgesat" type="number" min={0} step={50} value={Number.isFinite(s.minimum_order) ? s.minimum_order : ''} onChange={(e) => set('minimum_order', num(e.target.value))} />
          <TextInput label="Koha e dërgesës nga (min)" type="number" min={1} value={Number.isFinite(s.delivery_min_minutes) ? s.delivery_min_minutes : ''} onChange={(e) => set('delivery_min_minutes', num(e.target.value))} />
          <TextInput label="Koha e dërgesës deri (min)" type="number" min={1} value={Number.isFinite(s.delivery_max_minutes) ? s.delivery_max_minutes : ''} onChange={(e) => set('delivery_max_minutes', num(e.target.value))} />
        </div>
        <div className="mt-5">
          <Bilingual label="Zona e dërgesës" sq={s.delivery_area_sq} en={s.delivery_area_en} onSq={(v) => set('delivery_area_sq', v)} onEn={(v) => set('delivery_area_en', v)} maxLength={120} />
        </div>
      </Card>

      <Card title="Rrjetet sociale">
        <div className="grid gap-5 md:grid-cols-2">
          <TextInput label="Instagram" placeholder="https://www.instagram.com/emri" type="url" value={s.instagram_url} onChange={(e) => set('instagram_url', e.target.value)} />
          <TextInput label="Facebook" placeholder="https://www.facebook.com/emri" type="url" value={s.facebook_url} onChange={(e) => set('facebook_url', e.target.value)} />
        </div>
      </Card>

      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-beige-200 bg-white/95 backdrop-blur lg:left-[260px]">
        <div className="mx-auto flex max-w-6xl justify-end px-5 py-3 sm:px-10">
          <button type="submit" disabled={pending} className={adminButton.primary}>
            {pending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Save className="size-4" aria-hidden />}
            Ruaj cilësimet
          </button>
        </div>
      </div>
    </form>
  );
}
