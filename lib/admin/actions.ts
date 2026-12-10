'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createAdminClient, getAdminSession, type AdminSession } from './supabase';
import type { ActionResult, CategoryInput, OfferInput, ProductInput, SeoInput, SettingsInput } from './types';
import { daysOfWeek } from '@/config/restaurant';
import { slugify } from './slug';

/* ───────────────────────── helpers ───────────────────────── */

const BUCKET = 'menu-images';

type Failure = { ok: false; error: string };

function fail(error: string): Failure {
  return { ok: false, error };
}

/** Translates database errors into plain Albanian for the restaurant owner. */
function dbError(e: { code?: string; message?: string } | null | undefined): Failure {
  const code = e?.code;
  if (code === '23505') return fail('Ekziston tashmë një element me këtë emër/adresë (slug). Ndryshojeni dhe provoni përsëri.');
  if (code === '23503') return fail('Ky element përdoret diku tjetër (p.sh. kategoria ka ende produkte). Zhvendosini ose fshijini ato fillimisht.');
  if (code === '42501') return fail('Nuk keni leje për këtë veprim. Hyni përsëri si administrator.');
  if (code === '23514') return fail('Një nga vlerat nuk është e vlefshme. Kontrolloni fushat dhe provoni përsëri.');
  console.error('[admin] database error', e);
  return fail('Ndodhi një gabim gjatë ruajtjes. Provoni përsëri pas pak.');
}

async function session(): Promise<AdminSession | Failure> {
  const s = await getAdminSession();
  return s ?? fail('Sesioni ka skaduar. Ju lutemi hyni përsëri.');
}
const isFail = (x: AdminSession | Failure): x is Failure => !!x && typeof x === 'object' && 'ok' in x && (x as { ok: boolean }).ok === false;

/** Refreshes every public page (both languages) and the admin pages. */
function refreshSite() {
  revalidatePath('/[lang]', 'layout');
  revalidatePath('/admin', 'layout');
}

const clean = (v: unknown, max = 2000) => (typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, '').trim().slice(0, max) : '');
const cleanList = (v: unknown, maxItems = 30) => (Array.isArray(v) ? v.map((x) => clean(x, 120)).filter(Boolean).slice(0, maxItems) : []);
const int = (v: unknown, min = 0, max = 10_000_000) => {
  if (v === null || v === undefined || v === '' || (typeof v === 'number' && Number.isNaN(v))) return null;
  const n = Math.round(Number(v));
  return Number.isFinite(n) && n >= min && n <= max ? n : null;
};

/** Only images from our own folders or our Supabase bucket are accepted. */
function validImageUrl(url: string): boolean {
  if (url.startsWith('/images/')) return /^\/images\/[\w\-/.]+$/.test(url);
  const base = process.env.SUPABASE_URL;
  return !!base && url.startsWith(`${base}/storage/v1/object/public/${BUCKET}/`);
}

async function removeStoredImage(db: AdminSession['db'], url: string | null | undefined) {
  const base = process.env.SUPABASE_URL;
  const prefix = base ? `${base}/storage/v1/object/public/${BUCKET}/` : null;
  if (!url || !prefix || !url.startsWith(prefix)) return;
  await db.storage.from(BUCKET).remove([decodeURIComponent(url.slice(prefix.length))]);
}

/* ───────────────────────── auth ───────────────────────── */

export async function signIn(_prev: ActionResult | null, formData: FormData): Promise<ActionResult> {
  const email = clean(formData.get('email'), 200).toLowerCase();
  const password = String(formData.get('password') ?? '');
  if (!email || !password) return fail('Shkruani email-in dhe fjalëkalimin.');
  const db = await createAdminClient();
  if (!db) return fail('Supabase nuk është konfiguruar në këtë server.');

  const { error } = await db.auth.signInWithPassword({ email, password });
  if (error) return fail('Email-i ose fjalëkalimi është i pasaktë.');

  const s = await getAdminSession();
  if (!s) {
    await db.auth.signOut();
    return fail('Kjo llogari nuk ka të drejta administratori.');
  }
  redirect('/admin/');
}

export async function signOut(): Promise<void> {
  const db = await createAdminClient();
  await db?.auth.signOut();
  redirect('/admin/login/');
}

export async function changePassword(_prev: ActionResult | null, formData: FormData): Promise<ActionResult> {
  const s = await session();
  if (isFail(s)) return s;
  const password = String(formData.get('password') ?? '');
  const confirm = String(formData.get('confirm') ?? '');
  if (password.length < 10) return fail('Fjalëkalimi duhet të ketë të paktën 10 karaktere.');
  if (password !== confirm) return fail('Fjalëkalimet nuk përputhen.');
  const { error } = await s.db.auth.updateUser({ password });
  if (error) return fail('Fjalëkalimi nuk u ndryshua. Provoni një fjalëkalim tjetër, më të fortë.');
  return { ok: true, message: 'Fjalëkalimi u ndryshua me sukses.' };
}

/* ───────────────────────── products ───────────────────────── */

export async function saveProduct(input: ProductInput): Promise<ActionResult<{ id: string }>> {
  const s = await session();
  if (isFail(s)) return s;

  const name_sq = clean(input.name_sq, 80);
  const name_en = clean(input.name_en, 80) || name_sq;
  if (!name_sq) return fail('Shkruani emrin e produktit në shqip.');
  if (!clean(input.category_id, 60)) return fail('Zgjidhni kategorinë.');
  const image_url = clean(input.image_url, 500);
  if (!image_url || !validImageUrl(image_url)) return fail('Ngarkoni një foto për produktin.');

  const sizes = (Array.isArray(input.sizes) ? input.sizes : []).slice(0, 10).map((sz, i) => ({
    size_code: (clean(sz.size_code, 20) || `s${i + 1}`).toLowerCase().replace(/[^a-z0-9-]/g, ''),
    label_sq: clean(sz.label_sq, 40),
    label_en: clean(sz.label_en, 40) || clean(sz.label_sq, 40),
    detail: clean(sz.detail, 30),
    price: int(sz.price, 1, 1_000_000),
  }));
  if (!sizes.length) return fail('Shtoni të paktën një madhësi me çmim.');
  if (sizes.some((sz) => !sz.label_sq || sz.price === null)) return fail('Çdo madhësi duhet të ketë emër dhe çmim (më i madh se 0).');
  if (new Set(sizes.map((sz) => sz.size_code)).size !== sizes.length) return fail('Dy madhësi kanë të njëjtin kod. Ndryshoni njërin prej tyre.');

  const slug = (slugify(clean(input.slug, 80) || name_sq)) || `produkt-${Date.now()}`;
  const id = clean(input.id, 80) || slug;

  const payload = {
    id,
    slug,
    category_id: clean(input.category_id, 60),
    name_sq,
    name_en,
    short_description_sq: clean(input.short_description_sq, 200),
    short_description_en: clean(input.short_description_en, 200),
    description_sq: clean(input.description_sq, 1200),
    description_en: clean(input.description_en, 1200),
    ingredients_sq: cleanList(input.ingredients_sq),
    ingredients_en: cleanList(input.ingredients_en),
    image_url,
    image_alt_sq: clean(input.image_alt_sq, 200) || name_sq,
    image_alt_en: clean(input.image_alt_en, 200) || name_en,
    vegetarian: !!input.vegetarian,
    spicy: !!input.spicy,
    featured: !!input.featured,
    available: !!input.available,
    badge: ['bestseller', 'new', 'spicy', 'chef'].includes(input.badge) ? input.badge : '',
    sort_order: int(input.sort_order, 0, 100_000) ?? 0,
  };

  // When creating, make sure the id is not already taken by another product.
  if (!clean(input.id, 80)) {
    const { data: existing } = await s.db.from('products').select('id').eq('id', id).maybeSingle();
    if (existing) return fail('Ekziston tashmë një produkt me këtë emër. Ndryshoni pak emrin ose adresën (slug).');
  }

  const previous = clean(input.id, 80)
    ? (await s.db.from('products').select('image_url').eq('id', id).maybeSingle()).data?.image_url
    : null;
  const { error } = await s.db.rpc('admin_save_product', { p: payload, sizes });
  if (error) return dbError(error);
  if (previous && previous !== image_url) await removeStoredImage(s.db, previous);
  refreshSite();
  return { ok: true, message: 'Produkti u ruajt.', data: { id } };
}

export async function setProductFlag(id: string, field: 'available' | 'featured', value: boolean): Promise<ActionResult> {
  const s = await session();
  if (isFail(s)) return s;
  if (field !== 'available' && field !== 'featured') return fail('Veprim i pavlefshëm.');
  const { error } = await s.db.from('products').update({ [field]: !!value }).eq('id', clean(id, 80));
  if (error) return dbError(error);
  refreshSite();
  return { ok: true };
}

export async function deleteProduct(id: string): Promise<ActionResult> {
  const s = await session();
  if (isFail(s)) return s;
  const { data } = await s.db.from('products').select('image_url').eq('id', clean(id, 80)).maybeSingle();
  const { error } = await s.db.from('products').delete().eq('id', clean(id, 80));
  if (error) return dbError(error);
  await removeStoredImage(s.db, data?.image_url);
  refreshSite();
  return { ok: true, message: 'Produkti u fshi.' };
}

/* ───────────────────────── categories ───────────────────────── */

export async function saveCategory(input: CategoryInput): Promise<ActionResult<{ id: string }>> {
  const s = await session();
  if (isFail(s)) return s;
  const name_sq = clean(input.name_sq, 60);
  const name_en = clean(input.name_en, 60) || name_sq;
  if (!name_sq) return fail('Shkruani emrin e kategorisë në shqip.');
  const slug_sq = (slugify(clean(input.slug_sq, 60) || name_sq)) || `kategori-${Date.now()}`;
  const slug_en = (slugify(clean(input.slug_en, 60) || name_en)) || slug_sq;
  const id = clean(input.id, 60) || slug_sq;
  const row = {
    id,
    slug_sq,
    slug_en,
    name_sq,
    name_en,
    description_sq: clean(input.description_sq, 300),
    description_en: clean(input.description_en, 300),
    is_pizza: !!input.is_pizza,
    sort_order: int(input.sort_order, 0, 10_000) ?? 0,
  };
  const { error } = clean(input.id, 60)
    ? await s.db.from('categories').update(row).eq('id', id)
    : await s.db.from('categories').insert(row);
  if (error) return dbError(error);
  refreshSite();
  return { ok: true, message: 'Kategoria u ruajt.', data: { id } };
}

export async function deleteCategory(id: string): Promise<ActionResult> {
  const s = await session();
  if (isFail(s)) return s;
  const { count } = await s.db.from('products').select('id', { count: 'exact', head: true }).eq('category_id', clean(id, 60));
  if (count) return fail(`Kategoria ka ${count} produkte. Zhvendosini ose fshijini ato përpara se ta fshini kategorinë.`);
  const { error } = await s.db.from('categories').delete().eq('id', clean(id, 60));
  if (error) return dbError(error);
  refreshSite();
  return { ok: true, message: 'Kategoria u fshi.' };
}

/** Moves a category one place up or down in the menu order. */
export async function moveCategory(id: string, direction: 'up' | 'down'): Promise<ActionResult> {
  const s = await session();
  if (isFail(s)) return s;
  const { data, error } = await s.db.from('categories').select('id, sort_order').order('sort_order').order('id');
  if (error || !data) return dbError(error);
  const list = data.map((c, i) => ({ ...c, sort_order: i + 1 }));
  const i = list.findIndex((c) => c.id === id);
  const j = direction === 'up' ? i - 1 : i + 1;
  if (i < 0 || j < 0 || j >= list.length) return { ok: true };
  [list[i], list[j]] = [list[j]!, list[i]!];
  for (const [index, c] of list.entries()) {
    const { error: e } = await s.db.from('categories').update({ sort_order: index + 1 }).eq('id', c.id);
    if (e) return dbError(e);
  }
  refreshSite();
  return { ok: true };
}

/* ───────────────────────── offers ───────────────────────── */

export async function saveOffer(input: OfferInput): Promise<ActionResult<{ id: string }>> {
  const s = await session();
  if (isFail(s)) return s;
  const title_sq = clean(input.title_sq, 80);
  const title_en = clean(input.title_en, 80) || title_sq;
  if (!title_sq) return fail('Shkruani titullin e ofertës në shqip.');
  const price = int(input.price, 1, 1_000_000);
  if (price === null) return fail('Shkruani një çmim të vlefshëm.');
  const original = input.original_price === null || input.original_price === undefined || String(input.original_price) === '' ? null : int(input.original_price, 0, 1_000_000);
  if (original !== null && original <= price) return fail('Çmimi i rregullt duhet të jetë më i madh se çmimi i ofertës (ose lëreni bosh).');
  const image_url = clean(input.image_url, 500);
  if (!image_url || !validImageUrl(image_url)) return fail('Ngarkoni një foto për ofertën.');
  const date = (v: string | null) => (v && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : null);
  const starts_at = date(input.starts_at);
  const ends_at = date(input.ends_at);
  if (starts_at && ends_at && ends_at < starts_at) return fail('Data e mbarimit duhet të jetë pas datës së fillimit.');

  const slug = (slugify(clean(input.slug, 80) || title_sq)) || `oferte-${Date.now()}`;
  const id = clean(input.id, 80) || slug;
  const row = {
    id,
    slug,
    title_sq,
    title_en,
    description_sq: clean(input.description_sq, 600),
    description_en: clean(input.description_en, 600),
    includes_sq: cleanList(input.includes_sq, 12),
    includes_en: cleanList(input.includes_en, 12),
    conditions_sq: clean(input.conditions_sq, 400) || null,
    conditions_en: clean(input.conditions_en, 400) || null,
    highlight_sq: clean(input.highlight_sq, 30) || null,
    highlight_en: clean(input.highlight_en, 30) || null,
    image_url,
    image_alt_sq: clean(input.image_alt_sq, 200) || title_sq,
    image_alt_en: clean(input.image_alt_en, 200) || title_en,
    price,
    original_price: original,
    active: !!input.active,
    starts_at: starts_at ? `${starts_at}T00:00:00+01:00` : null,
    ends_at: ends_at ? `${ends_at}T23:59:59+01:00` : null,
    sort_order: int(input.sort_order, 0, 10_000) ?? 0,
  };
  const { error } = clean(input.id, 80)
    ? await s.db.from('offers').update(row).eq('id', id)
    : await s.db.from('offers').insert(row);
  if (error) return dbError(error);
  refreshSite();
  return { ok: true, message: 'Oferta u ruajt.', data: { id } };
}

export async function setOfferActive(id: string, active: boolean): Promise<ActionResult> {
  const s = await session();
  if (isFail(s)) return s;
  const { error } = await s.db.from('offers').update({ active: !!active }).eq('id', clean(id, 80));
  if (error) return dbError(error);
  refreshSite();
  return { ok: true };
}

export async function deleteOffer(id: string): Promise<ActionResult> {
  const s = await session();
  if (isFail(s)) return s;
  const { data } = await s.db.from('offers').select('image_url').eq('id', clean(id, 80)).maybeSingle();
  const { error } = await s.db.from('offers').delete().eq('id', clean(id, 80));
  if (error) return dbError(error);
  await removeStoredImage(s.db, data?.image_url);
  refreshSite();
  return { ok: true, message: 'Oferta u fshi.' };
}

/* ───────────────────────── settings ───────────────────────── */

export async function saveSettings(input: SettingsInput): Promise<ActionResult> {
  const s = await session();
  if (isFail(s)) return s;
  const whatsapp = clean(input.whatsapp_number, 30).replace(/\D/g, '');
  if (!/^\d{8,15}$/.test(whatsapp)) return fail('Numri i WhatsApp duhet të jetë në formatin ndërkombëtar, vetëm shifra (p.sh. 355691234567).');
  const phone_e164 = clean(input.phone_e164, 30).replace(/[^\d+]/g, '');
  if (!/^\+?\d{8,15}$/.test(phone_e164)) return fail('Numri i telefonit për thirrje nuk është i vlefshëm (p.sh. +355691234567).');
  if (!clean(input.phone_display, 40) || !clean(input.street, 120) || !clean(input.city_sq, 60)) return fail('Plotësoni telefonin, rrugën dhe qytetin.');
  const email = clean(input.email, 120);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail('Email-i nuk është i vlefshëm.');
  const lat = Number(input.latitude);
  const lng = Number(input.longitude);
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) return fail('Koordinatat e hartës nuk janë të vlefshme.');
  const url = (v: string) => {
    const u = clean(v, 300);
    return !u || /^https:\/\/[^\s]+$/.test(u) ? u : null;
  };
  const instagram = url(input.instagram_url);
  const facebook = url(input.facebook_url);
  if (instagram === null || facebook === null) return fail('Linket e rrjeteve sociale duhet të fillojnë me https://');

  const time = /^([01]\d|2[0-3]):[0-5]\d$/;
  const hours = (Array.isArray(input.opening_hours) ? input.opening_hours : []).slice(0, 7).map((h) => ({
    days: (Array.isArray(h.days) ? h.days : []).filter((d) => (daysOfWeek as string[]).includes(d)),
    label_sq: clean(h.label_sq, 40),
    label_en: clean(h.label_en, 40),
    opens: clean(h.opens, 5),
    closes: clean(h.closes, 5) === '00:00' ? '23:59' : clean(h.closes, 5),
  }));
  if (!hours.length) return fail('Shtoni të paktën një rresht me orarin e punës.');
  if (hours.some((h) => !h.days.length || !h.label_sq || !time.test(h.opens) || !time.test(h.closes))) {
    return fail('Çdo rresht i orarit duhet të ketë ditët, emërtimin dhe orët (p.sh. 11:00 – 23:00).');
  }

  const n = (v: unknown, min: number, max: number, label: string) => {
    const x = int(v, min, max);
    if (x === null) throw new Error(label);
    return x;
  };
  let numbers;
  try {
    numbers = {
      delivery_fee: n(input.delivery_fee, 0, 100_000, 'Tarifa e dërgesës'),
      free_delivery_from: n(input.free_delivery_from, 0, 1_000_000, 'Dërgesa falas nga'),
      minimum_order: n(input.minimum_order, 0, 1_000_000, 'Porosia minimale'),
      delivery_min_minutes: n(input.delivery_min_minutes, 1, 600, 'Koha minimale'),
      delivery_max_minutes: n(input.delivery_max_minutes, 1, 600, 'Koha maksimale'),
    };
  } catch (e) {
    return fail(`${(e as Error).message}: shkruani një numër të vlefshëm.`);
  }
  if (numbers.delivery_max_minutes < numbers.delivery_min_minutes) return fail('Koha maksimale e dërgesës duhet të jetë më e madhe se minimalja.');

  const row = {
    id: true,
    name: clean(input.name, 60) || 'PICA IME',
    is_demo: !!input.is_demo,
    tagline_sq: clean(input.tagline_sq, 60),
    tagline_en: clean(input.tagline_en, 60),
    phone_display: clean(input.phone_display, 40),
    phone_e164,
    whatsapp_number: whatsapp,
    email,
    street: clean(input.street, 120),
    city_sq: clean(input.city_sq, 60),
    city_en: clean(input.city_en, 60) || clean(input.city_sq, 60),
    postal_code: clean(input.postal_code, 12),
    country_sq: clean(input.country_sq, 60),
    country_en: clean(input.country_en, 60),
    latitude: lat,
    longitude: lng,
    price_range: clean(input.price_range, 5) || '$$',
    opening_hours: hours,
    ...numbers,
    delivery_area_sq: clean(input.delivery_area_sq, 120),
    delivery_area_en: clean(input.delivery_area_en, 120),
    instagram_url: instagram,
    facebook_url: facebook,
  };
  const { error } = await s.db.from('restaurant_settings').upsert(row, { onConflict: 'id' });
  if (error) return dbError(error);
  refreshSite();
  return { ok: true, message: 'Cilësimet u ruajtën. Faqja u përditësua.' };
}

/* ───────────────────────── SEO ───────────────────────── */

export async function saveSeo(entries: SeoInput[]): Promise<ActionResult> {
  const s = await session();
  if (isFail(s)) return s;
  const routes = ['home', 'menu', 'about', 'offers', 'contact'];
  const valid = (Array.isArray(entries) ? entries : []).filter((e) => routes.includes(e.route_key) && (e.locale === 'sq' || e.locale === 'en'));
  const toSave = valid.map((e) => ({ route_key: e.route_key, locale: e.locale, title: clean(e.title, 70), description: clean(e.description, 170) }));
  const filled = toSave.filter((e) => e.title && e.description);
  const empty = toSave.filter((e) => !e.title && !e.description);
  if (toSave.some((e) => (e.title && !e.description) || (!e.title && e.description))) {
    return fail('Për çdo faqe plotësoni edhe titullin edhe përshkrimin, ose lërini të dyja bosh për tekstin standard.');
  }
  if (filled.length) {
    const { error } = await s.db.from('page_seo').upsert(filled, { onConflict: 'route_key,locale' });
    if (error) return dbError(error);
  }
  for (const e of empty) {
    const { error } = await s.db.from('page_seo').delete().eq('route_key', e.route_key).eq('locale', e.locale);
    if (error) return dbError(error);
  }
  refreshSite();
  return { ok: true, message: 'Të dhënat SEO u ruajtën.' };
}
