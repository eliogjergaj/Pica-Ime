'use client';

import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import { Loader2, RotateCcw, Save } from 'lucide-react';
import { saveSeo } from '@/lib/admin/actions';
import type { SeoInput } from '@/lib/admin/types';
import { adminButton, Card, inputClass, useToast } from './ui';
import { cn } from '@/lib/cn';

type Pair = { title: string; description: string };
export interface SeoPage {
  key: string;
  label: string;
  paths: { sq: string; en: string };
  defaults: { sq: Pair; en: Pair };
  values: { sq: Pair; en: Pair };
}

function Counter({ value, ideal, max }: { value: number; ideal: number; max: number }) {
  return <span className={cn('tabular-nums', value > ideal ? 'text-tomato-700' : 'text-ink-muted')}>{value}/{ideal}{value > max ? ' (shumë i gjatë)' : ''}</span>;
}

export function SeoForm({ pages }: { pages: SeoPage[] }) {
  const router = useRouter();
  const toast = useToast();
  const [state, setState] = useState(pages);
  const [pending, start] = useTransition();

  const update = (i: number, lang: 'sq' | 'en', patch: Partial<Pair>) =>
    setState((all) => all.map((p, j) => (j === i ? { ...p, values: { ...p.values, [lang]: { ...p.values[lang], ...patch } } } : p)));

  const submit = () => {
    const entries: SeoInput[] = state.flatMap((p) => (['sq', 'en'] as const).map((l) => ({ route_key: p.key, locale: l, title: p.values[l].title, description: p.values[l].description })));
    start(async () => {
      const res = await saveSeo(entries);
      if (!res.ok) return toast('error', res.error);
      toast('success', res.message ?? 'U ruajt.');
      router.refresh();
    });
  };

  return (
    <form onSubmit={(e) => { e.preventDefault(); submit(); }} className="space-y-6 pb-28">
      {state.map((p, i) => (
        <Card key={p.key} title={p.label}>
          <div className="grid gap-6 lg:grid-cols-2">
            {(['sq', 'en'] as const).map((l) => {
              const v = p.values[l];
              const d = p.defaults[l];
              const shownTitle = v.title || d.title;
              const shownDesc = v.description || d.description;
              return (
                <div key={l} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className={cn('rounded-md px-1.5 py-0.5 text-[0.65rem] font-bold tracking-wider', l === 'sq' ? 'bg-tomato-50 text-tomato-700' : 'bg-olive-50 text-olive-700')}>{l === 'sq' ? 'SHQIP' : 'ENGLISH'}</span>
                    {v.title || v.description ? (
                      <button type="button" className={adminButton.ghost} onClick={() => update(i, l, { title: '', description: '' })}>
                        <RotateCcw className="size-3.5" aria-hidden />Kthe tekstin standard
                      </button>
                    ) : null}
                  </div>
                  <div>
                    <label htmlFor={`${p.key}-${l}-t`} className="mb-1 flex justify-between text-sm font-semibold">Titulli <Counter value={shownTitle.length} ideal={60} max={70} /></label>
                    <input id={`${p.key}-${l}-t`} value={v.title} placeholder={d.title} maxLength={70} onChange={(e) => update(i, l, { title: e.target.value })} className={inputClass} />
                  </div>
                  <div>
                    <label htmlFor={`${p.key}-${l}-d`} className="mb-1 flex justify-between text-sm font-semibold">Përshkrimi <Counter value={shownDesc.length} ideal={155} max={170} /></label>
                    <textarea id={`${p.key}-${l}-d`} rows={3} value={v.description} placeholder={d.description} maxLength={170} onChange={(e) => update(i, l, { description: e.target.value })} className={cn(inputClass, 'resize-y')} />
                  </div>
                  {/* Google-style preview */}
                  <div className="rounded-xl border border-beige-200 bg-white p-4">
                    <p className="truncate text-xs text-olive-700">{p.paths[l]}</p>
                    <p className="mt-0.5 line-clamp-1 text-[1.05rem] text-[#1a0dab]">{shownTitle}</p>
                    <p className="mt-0.5 line-clamp-2 text-sm text-ink-soft">{shownDesc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      ))}
      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-beige-200 bg-white/95 backdrop-blur lg:left-[260px]">
        <div className="mx-auto flex max-w-6xl justify-end px-5 py-3 sm:px-10">
          <button type="submit" disabled={pending} className={adminButton.primary}>
            {pending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Save className="size-4" aria-hidden />}Ruaj SEO
          </button>
        </div>
      </div>
    </form>
  );
}
