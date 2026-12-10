-- PICA IME – migration 004: remove the unused page_seo table.
-- SEO titles/descriptions are no longer edited from the admin panel; the site uses its built-in,
-- hand-written metadata (i18n/dictionaries). The table was never used, so nothing is lost.
drop table if exists public.page_seo;
