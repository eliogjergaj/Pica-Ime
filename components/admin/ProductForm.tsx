'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import { ArrowDown, ArrowUp, Loader2, Plus, Save, Sparkles, Trash2 } from 'lucide-react';
import { saveProduct } from '@/lib/admin/actions';
import { slugify } from '@/lib/admin/slug';
import type { ProductInput, SizeInput } from '@/lib/admin/types';
import { PIZZA_SIZES, SINGLE_SIZE } from '@/lib/admin/defaults';
import { ImageUpload } from './ImageUpload';
import { adminButton, Bilingual, Card, Field, inputClass, linesToList, TextInput, Toggle, useToast } from './ui';

interface Props {
  initial: ProductInput;
  categories: { id: string; name: string; isPizza: boolean }[];
  supabase: { url: string; key: string } | null;
  isNew: boolean;
}

export function ProductForm({ initial, categories, supabase, isNew }: Props) {
  const router = useRouter();
  const toast = useToast();
  const [p, setP] = useState<ProductInput>(initial);
  const [ingredientsSq, setIngredientsSq] = useState(initial.ingredients_sq.join('\n'));
  const [ingredientsEn, setIngredientsEn] = useState(initial.ingredients_en.join('\n'));
  const [pending, start] = useTransition();
  const [dirty, setDirty] = useState(false);

  const set = <K extends keyof ProductInput>(key: K, value: ProductInput[K]) => {
    setP((prev) => ({ ...prev, [key]: value }));
    setDirty(true);
  };
  const setSize = (i: number, patch: Partial<SizeInput>) => set('sizes', p.sizes.map((s, j) => (j === i ? { ...s, ...patch } : s)));
  const moveSize = (i: number, d: -1 | 1) => {
    const next = [...p.sizes];
    const j = i + d;
    if (j < 0 || j >= next.length) return;
    [next[i], next[j]] = [next[j]!, next[i]!];
    set('sizes', next);
  };
  const addSize = () => {
    const used = new Set(p.sizes.map((s) => s.size_code));
    let n = p.sizes.length + 1;
    while (used.has(`s${n}`)) n++;
    set('sizes', [...p.sizes, { size_code: `s${n}`, label_sq: '', label_en: '', detail: '', price: 0 }]);
  };

  const submit = () => {
    const payload: ProductInput = { ...p, ingredients_sq: linesToList(ingredientsSq), ingredients_en: linesToList(ingredientsEn) };
    start(async () => {
      const res = await saveProduct(payload);
      if (!res.ok) return toast('error', res.error);
      toast('success', res.message ?? 'U ruajt.');
      setDirty(false);
      if (isNew) router.push('/admin/products/');
      else router.refresh();
    });
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
      className="space-y-6 pb-28"
    >
      <Card title="Informacioni bazë" description="Emri dhe përshkrimi shfaqen në meny. Shkruani tekstin në shqip; anglishtja është për vizitorët e huaj.">
        <div className="space-y-6">
          <Bilingual
            label="Emri i produktit"
            sq={p.name_sq}
            en={p.name_en}
            onSq={(v) => set('name_sq', v)}
            onEn={(v) => set('name_en', v)}
            maxLength={80}
            placeholderSq="p.sh. Pica Margherita"
            placeholderEn="e.g. Margherita Pizza"
          />
          <Field label="Kategoria" htmlFor="category">
            <select
              id="category"
              value={p.category_id}
              onChange={(e) => set('category_id', e.target.value)}
              className={`${inputClass} max-w-sm`}
            >
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </Field>
          <Bilingual
            label="Përshkrim i shkurtër"
            hint="Një fjali që shfaqet në kartën e produktit (maks. 200 shkronja)."
            sq={p.short_description_sq}
            en={p.short_description_en}
            onSq={(v) => set('short_description_sq', v)}
            onEn={(v) => set('short_description_en', v)}
            maxLength={200}
          />
          <Bilingual
            label="Përshkrimi i plotë"
            hint="Shfaqet kur klienti hap detajet e produktit."
            sq={p.description_sq}
            en={p.description_en}
            onSq={(v) => set('description_sq', v)}
            onEn={(v) => set('description_en', v)}
            multiline
            rows={4}
            maxLength={1200}
          />
          <Bilingual
            label="Përbërësit"
            hint="Shkruani një përbërës për çdo rresht."
            sq={ingredientsSq}
            en={ingredientsEn}
            onSq={(v) => { setIngredientsSq(v); setDirty(true); }}
            onEn={(v) => { setIngredientsEn(v); setDirty(true); }}
            multiline
            rows={5}
            placeholderSq={'Salcë domateje\nMocarelë\nBorzilok'}
            placeholderEn={'Tomato sauce\nMozzarella\nBasil'}
          />
        </div>
      </Card>

      <Card title="Fotoja" description="Përdorni një foto të qartë dhe të ndriçuar mirë të produktit.">
        <ImageUpload value={p.image_url} onChange={(url) => set('image_url', url)} folder="products" supabase={supabase} onError={(m) => toast('error', m)} />
      </Card>

      <Card title="Madhësitë dhe çmimet" description="Çdo madhësi ka çmimin e vet në lekë. Klienti zgjedh madhësinë dhe çmimi ndryshon automatikisht.">
        <div className="mb-4 flex flex-wrap gap-2">
          <button
            type="button"
            className={adminButton.secondary}
            onClick={() => set('sizes', PIZZA_SIZES.map((s) => ({ ...s, price: p.sizes.find((x) => x.size_code === s.size_code)?.price ?? 0 })))}
          >
            <Sparkles className="size-4" aria-hidden />
            Madhësitë standarde të picës
          </button>
          <button type="button" className={adminButton.secondary} onClick={() => set('sizes', SINGLE_SIZE.map((s) => ({ ...s, price: p.sizes[0]?.price ?? 0 })))}>
            Vetëm një madhësi
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="text-left text-xs font-semibold text-ink-muted">
              <tr>
                <th className="pr-2 pb-2">Emri (shqip)</th>
                <th className="px-2 pb-2">Emri (anglisht)</th>
                <th className="px-2 pb-2">Detaj (p.sh. 30 cm)</th>
                <th className="px-2 pb-2">Çmimi (lekë)</th>
                <th className="pb-2"><span className="sr-only">Veprime</span></th>
              </tr>
            </thead>
            <tbody>
              {p.sizes.map((s, i) => (
                <tr key={i}>
                  <td className="py-1.5 pr-2"><input aria-label={`Madhësia ${i + 1}, emri shqip`} value={s.label_sq} onChange={(e) => setSize(i, { label_sq: e.target.value })} className={inputClass} maxLength={40} /></td>
                  <td className="px-2 py-1.5"><input aria-label={`Madhësia ${i + 1}, emri anglisht`} value={s.label_en} onChange={(e) => setSize(i, { label_en: e.target.value })} className={inputClass} maxLength={40} /></td>
                  <td className="px-2 py-1.5"><input aria-label={`Madhësia ${i + 1}, detaj`} value={s.detail} onChange={(e) => setSize(i, { detail: e.target.value })} className={inputClass} maxLength={30} /></td>
                  <td className="px-2 py-1.5">
                    <input
                      aria-label={`Madhësia ${i + 1}, çmimi`}
                      type="number"
                      inputMode="numeric"
                      min={0}
                      step={10}
                      value={Number.isFinite(s.price) ? s.price : ''}
                      onChange={(e) => setSize(i, { price: e.target.value === '' ? NaN : Number(e.target.value) })}
                      className={`${inputClass} w-32 tabular-nums`}
                    />
                  </td>
                  <td className="py-1.5 pl-1">
                    <div className="flex">
                      <button type="button" onClick={() => moveSize(i, -1)} disabled={i === 0} className={adminButton.ghost} aria-label="Lart"><ArrowUp className="size-4" aria-hidden /></button>
                      <button type="button" onClick={() => moveSize(i, 1)} disabled={i === p.sizes.length - 1} className={adminButton.ghost} aria-label="Poshtë"><ArrowDown className="size-4" aria-hidden /></button>
                      <button type="button" onClick={() => set('sizes', p.sizes.filter((_, j) => j !== i))} disabled={p.sizes.length === 1} className={`${adminButton.ghost} hover:text-tomato-700`} aria-label="Hiq madhësinë"><Trash2 className="size-4" aria-hidden /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <button type="button" onClick={addSize} className={`${adminButton.ghost} mt-2`}><Plus className="size-4" aria-hidden />Shto madhësi</button>
      </Card>

      <Card title="Shfaqja në faqe">
        <div className="grid gap-3 md:grid-cols-2">
          <Toggle checked={p.available} onChange={(v) => set('available', v)} label="Në meny" description="Fikeni kur produkti ka mbaruar përkohësisht." />
          <Toggle checked={p.featured} onChange={(v) => set('featured', v)} label="Në kryefaqe" description="Shfaqet te “Më të porositurat” (rekomandohen 6)." />
          <Toggle checked={p.vegetarian} onChange={(v) => set('vegetarian', v)} label="Vegjetariane" description="Shfaq shenjën e gjethes dhe filtrin vegjetarian." />
          <Toggle checked={p.spicy} onChange={(v) => set('spicy', v)} label="Pikante" description="Shfaq shenjën e flakës." />
        </div>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <Field label="Etiketa mbi foto" htmlFor="badge">
            <select id="badge" value={p.badge} onChange={(e) => set('badge', e.target.value as ProductInput['badge'])} className={inputClass}>
              <option value="">Pa etiketë</option>
              <option value="bestseller">Më e shitura</option>
              <option value="new">E re</option>
              <option value="spicy">Pikante</option>
              <option value="chef">Zgjedhja e shefit</option>
            </select>
          </Field>
          <TextInput label="Renditja" hint="Numri më i vogël shfaqet i pari brenda kategorisë." type="number" min={0} value={p.sort_order} onChange={(e) => set('sort_order', Number(e.target.value))} />
        </div>
      </Card>

      <details className="rounded-2xl bg-white p-5 shadow-card ring-1 ring-ink/5 sm:p-7">
        <summary className="cursor-pointer text-base font-semibold">Opsione të avancuara (SEO dhe aksesueshmëri)</summary>
        <div className="mt-5 space-y-5">
          <TextInput
            label="Adresa e produktit (slug)"
            hint={`Krijohet automatikisht nga emri: ${slugify(p.slug || p.name_sq) || '…'}`}
            value={p.slug}
            onChange={(e) => set('slug', e.target.value)}
            placeholder={slugify(p.name_sq)}
            maxLength={80}
          />
          <Bilingual
            label="Përshkrimi i fotos (alt text)"
            hint="Përshkruani çfarë shihet në foto. E lexojnë Google dhe lexuesit e ekranit. Nëse e lini bosh, përdoret emri."
            sq={p.image_alt_sq}
            en={p.image_alt_en}
            onSq={(v) => set('image_alt_sq', v)}
            onEn={(v) => set('image_alt_en', v)}
            maxLength={200}
          />
        </div>
      </details>

      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-beige-200 bg-white/95 backdrop-blur lg:left-[260px]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3 sm:px-10">
          <p className="text-sm text-ink-muted">{dirty ? 'Keni ndryshime të paruajtura.' : isNew ? 'Plotësoni fushat dhe ruajeni.' : 'Të gjitha ndryshimet janë ruajtur.'}</p>
          <div className="flex gap-2">
            <Link href="/admin/products/" className={adminButton.secondary}>Kthehu</Link>
            <button type="submit" disabled={pending} className={adminButton.primary}>
              {pending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Save className="size-4" aria-hidden />}
              {isNew ? 'Shto produktin' : 'Ruaj ndryshimet'}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
