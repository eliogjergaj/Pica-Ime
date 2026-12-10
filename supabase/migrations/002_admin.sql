-- ════════════════════════════════════════════════════════════════════════════
-- PICA IME – migration 002: admin panel support
-- Run once in the Supabase SQL editor AFTER schema.sql (safe to run again).
-- ════════════════════════════════════════════════════════════════════════════

-- Extra restaurant settings edited from the admin panel.
alter table public.restaurant_settings
  add column if not exists is_demo              boolean not null default true,
  add column if not exists tagline_sq           text,
  add column if not exists tagline_en           text,
  add column if not exists country_sq           text,
  add column if not exists country_en           text,
  add column if not exists delivery_min_minutes integer not null default 30,
  add column if not exists delivery_max_minutes integer not null default 45,
  add column if not exists delivery_area_sq     text,
  add column if not exists delivery_area_en     text;

-- Saves a product and replaces its sizes in ONE transaction.
-- SECURITY INVOKER: runs with the caller's permissions, so RLS (is_admin) still applies.
create or replace function public.admin_save_product(p jsonb, sizes jsonb)
returns text
language plpgsql
security invoker
set search_path = public
as $$
declare
  pid text := p->>'id';
begin
  if not public.is_admin() then
    raise exception 'not authorized' using errcode = '42501';
  end if;
  if pid is null or pid = '' then
    raise exception 'missing product id';
  end if;
  if jsonb_array_length(coalesce(sizes, '[]'::jsonb)) = 0 then
    raise exception 'a product needs at least one size';
  end if;

  insert into public.products as t (
    id, slug, category_id, name_sq, name_en, short_description_sq, short_description_en,
    description_sq, description_en, ingredients_sq, ingredients_en, image_url, image_alt_sq, image_alt_en,
    vegetarian, spicy, featured, available, badge, sort_order
  ) values (
    pid, p->>'slug', p->>'category_id', p->>'name_sq', p->>'name_en',
    coalesce(p->>'short_description_sq', ''), coalesce(p->>'short_description_en', ''),
    coalesce(p->>'description_sq', ''), coalesce(p->>'description_en', ''),
    array(select jsonb_array_elements_text(coalesce(p->'ingredients_sq', '[]'::jsonb))),
    array(select jsonb_array_elements_text(coalesce(p->'ingredients_en', '[]'::jsonb))),
    p->>'image_url', coalesce(p->>'image_alt_sq', ''), coalesce(p->>'image_alt_en', ''),
    coalesce((p->>'vegetarian')::boolean, false), coalesce((p->>'spicy')::boolean, false),
    coalesce((p->>'featured')::boolean, false), coalesce((p->>'available')::boolean, true),
    nullif(p->>'badge', ''), coalesce((p->>'sort_order')::integer, 0)
  )
  on conflict (id) do update set
    slug = excluded.slug, category_id = excluded.category_id,
    name_sq = excluded.name_sq, name_en = excluded.name_en,
    short_description_sq = excluded.short_description_sq, short_description_en = excluded.short_description_en,
    description_sq = excluded.description_sq, description_en = excluded.description_en,
    ingredients_sq = excluded.ingredients_sq, ingredients_en = excluded.ingredients_en,
    image_url = excluded.image_url, image_alt_sq = excluded.image_alt_sq, image_alt_en = excluded.image_alt_en,
    vegetarian = excluded.vegetarian, spicy = excluded.spicy, featured = excluded.featured,
    available = excluded.available, badge = excluded.badge, sort_order = excluded.sort_order;

  delete from public.product_sizes where product_id = pid;

  insert into public.product_sizes (product_id, size_code, label_sq, label_en, detail, price, sort_order)
  select pid, s->>'size_code', s->>'label_sq', s->>'label_en', nullif(s->>'detail', ''),
         (s->>'price')::integer, (ord - 1)::integer
  from jsonb_array_elements(sizes) with ordinality as x(s, ord);

  return pid;
end $$;

revoke all on function public.admin_save_product(jsonb, jsonb) from public, anon;
grant execute on function public.admin_save_product(jsonb, jsonb) to authenticated;
