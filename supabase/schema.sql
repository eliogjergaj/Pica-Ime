-- ════════════════════════════════════════════════════════════════════════════
-- PICA IME – Supabase schema (PostgreSQL)
-- Run in the Supabase SQL editor, then run supabase/seed.sql for the sample menu.
--
-- Security model
--   • Public visitors (anon key) can only READ published content, enforced by RLS.
--   • Writes are allowed only for authenticated users listed in public.admin_users.
--   • The service-role key bypasses RLS: use it only in server code, never in the browser.
-- ════════════════════════════════════════════════════════════════════════════

create extension if not exists "pgcrypto";

-- ─── Helpers ────────────────────────────────────────────────────────────────
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

-- ─── Admins ─────────────────────────────────────────────────────────────────
create table if not exists public.admin_users (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  role       text not null default 'editor' check (role in ('owner', 'editor')),
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admin_users where user_id = auth.uid());
$$;

-- ─── Categories ─────────────────────────────────────────────────────────────
create table if not exists public.categories (
  id              text primary key,                 -- e.g. 'classic'
  slug_sq         text not null unique,
  slug_en         text not null unique,
  name_sq         text not null,
  name_en         text not null,
  description_sq  text,
  description_en  text,
  is_pizza        boolean not null default false,
  sort_order      integer not null default 0,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

-- ─── Products ───────────────────────────────────────────────────────────────
create table if not exists public.products (
  id                    text primary key,           -- stable id, used in carts
  slug                  text not null unique,
  category_id           text not null references public.categories (id) on update cascade on delete restrict,
  name_sq               text not null,
  name_en               text not null,
  short_description_sq  text not null default '',
  short_description_en  text not null default '',
  description_sq        text not null default '',
  description_en        text not null default '',
  ingredients_sq        text[] not null default '{}',
  ingredients_en        text[] not null default '{}',
  image_url             text not null,              -- /images/... or a Supabase Storage public URL
  image_alt_sq          text not null default '',
  image_alt_en          text not null default '',
  vegetarian            boolean not null default false,
  spicy                 boolean not null default false,
  featured              boolean not null default false,
  available             boolean not null default true,
  badge                 text check (badge in ('bestseller', 'new', 'spicy', 'chef')),
  sort_order            integer not null default 0,
  created_at            timestamptz not null default now(),
  updated_at            timestamptz not null default now()
);
create index if not exists products_category_idx on public.products (category_id, sort_order);

-- ─── Product sizes (each with its own price, in ALL) ────────────────────────
create table if not exists public.product_sizes (
  id          uuid primary key default gen_random_uuid(),
  product_id  text not null references public.products (id) on delete cascade,
  size_code   text not null,                        -- 's' | 'm' | 'l' | 'xl' | 'std' …
  label_sq    text not null,
  label_en    text not null,
  detail      text,                                 -- '26 cm', '330 ml'
  price       integer not null check (price >= 0),
  sort_order  integer not null default 0,
  unique (product_id, size_code)
);

-- ─── Offers ─────────────────────────────────────────────────────────────────
create table if not exists public.offers (
  id              text primary key,
  slug            text not null unique,
  title_sq        text not null,
  title_en        text not null,
  description_sq  text not null default '',
  description_en  text not null default '',
  includes_sq     text[] not null default '{}',
  includes_en     text[] not null default '{}',
  conditions_sq   text,
  conditions_en   text,
  highlight_sq    text,
  highlight_en    text,
  image_url       text not null,
  image_alt_sq    text not null default '',
  image_alt_en    text not null default '',
  price           integer not null check (price >= 0),
  original_price  integer check (original_price is null or original_price >= 0),
  active          boolean not null default true,
  starts_at       timestamptz,
  ends_at         timestamptz,
  sort_order      integer not null default 0,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

-- ─── Restaurant settings (single row) ───────────────────────────────────────
create table if not exists public.restaurant_settings (
  id                 boolean primary key default true check (id), -- enforces one row
  name               text not null default 'PICA IME',
  phone_display      text not null,
  phone_e164         text not null,
  whatsapp_number    text not null check (whatsapp_number ~ '^[0-9]{8,15}$'),
  email              text,
  street             text not null,
  city_sq            text not null,
  city_en            text not null,
  postal_code        text,
  latitude           double precision,
  longitude          double precision,
  price_range        text default '$$',
  opening_hours      jsonb not null default '[]'::jsonb,  -- [{days:[..], opens:'11:00', closes:'23:00', label_sq, label_en}]
  delivery_fee       integer not null default 150,
  free_delivery_from integer not null default 2500,
  minimum_order      integer not null default 600,
  instagram_url      text,
  facebook_url       text,
  updated_at         timestamptz not null default now()
);

-- ─── Localized page SEO (optional overrides of the dictionary metadata) ─────
create table if not exists public.page_seo (
  route_key    text not null check (route_key in ('home', 'menu', 'about', 'offers', 'contact')),
  locale       text not null check (locale in ('sq', 'en')),
  title        text not null check (char_length(title) <= 70),
  description  text not null check (char_length(description) <= 170),
  updated_at   timestamptz not null default now(),
  primary key (route_key, locale)
);

-- ─── updated_at triggers ────────────────────────────────────────────────────
do $$
declare t text;
begin
  foreach t in array array['categories', 'products', 'offers', 'restaurant_settings', 'page_seo'] loop
    execute format('drop trigger if exists %1$s_updated_at on public.%1$s', t);
    execute format('create trigger %1$s_updated_at before update on public.%1$s for each row execute function public.set_updated_at()', t);
  end loop;
end $$;

-- ─── Row Level Security ─────────────────────────────────────────────────────
alter table public.admin_users         enable row level security;
alter table public.categories          enable row level security;
alter table public.products            enable row level security;
alter table public.product_sizes       enable row level security;
alter table public.offers              enable row level security;
alter table public.restaurant_settings enable row level security;
alter table public.page_seo            enable row level security;

-- Public read access (published content only)
drop policy if exists "public read categories" on public.categories;
create policy "public read categories" on public.categories for select using (true);

drop policy if exists "public read products" on public.products;
create policy "public read products" on public.products for select using (true);

drop policy if exists "public read sizes" on public.product_sizes;
create policy "public read sizes" on public.product_sizes for select using (true);

drop policy if exists "public read active offers" on public.offers;
create policy "public read active offers" on public.offers for select
  using (active and (starts_at is null or starts_at <= now()) and (ends_at is null or ends_at > now()));

drop policy if exists "public read settings" on public.restaurant_settings;
create policy "public read settings" on public.restaurant_settings for select using (true);

drop policy if exists "public read seo" on public.page_seo;
create policy "public read seo" on public.page_seo for select using (true);

-- Admin full access
do $$
declare t text;
begin
  foreach t in array array['categories', 'products', 'product_sizes', 'offers', 'restaurant_settings', 'page_seo'] loop
    execute format('drop policy if exists "admin write %1$s" on public.%1$s', t);
    execute format('create policy "admin write %1$s" on public.%1$s for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;

-- Admins can see the admin list; only the service role can change it.
drop policy if exists "admins read admins" on public.admin_users;
create policy "admins read admins" on public.admin_users for select to authenticated using (public.is_admin());

-- ─── Storage: product photos ────────────────────────────────────────────────
insert into storage.buckets (id, name, public)
values ('menu-images', 'menu-images', true)
on conflict (id) do nothing;

drop policy if exists "public read menu images" on storage.objects;
create policy "public read menu images" on storage.objects for select using (bucket_id = 'menu-images');

drop policy if exists "admin upload menu images" on storage.objects;
create policy "admin upload menu images" on storage.objects for insert to authenticated
  with check (bucket_id = 'menu-images' and public.is_admin());

drop policy if exists "admin update menu images" on storage.objects;
create policy "admin update menu images" on storage.objects for update to authenticated
  using (bucket_id = 'menu-images' and public.is_admin());

drop policy if exists "admin delete menu images" on storage.objects;
create policy "admin delete menu images" on storage.objects for delete to authenticated
  using (bucket_id = 'menu-images' and public.is_admin());
