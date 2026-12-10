export const locales = ['sq', 'en'] as const;
export type Locale = (typeof locales)[number];

/** Albanian is the primary language and the default for every visitor. */
export const defaultLocale: Locale = 'sq';

/** BCP-47 values used in <html lang>, hreflang and Open Graph. */
export const localeMeta: Record<Locale, { htmlLang: string; hreflang: string; ogLocale: string; label: string; short: string }> = {
  sq: { htmlLang: 'sq-AL', hreflang: 'sq-AL', ogLocale: 'sq_AL', label: 'Shqip', short: 'SQ' },
  en: { htmlLang: 'en', hreflang: 'en', ogLocale: 'en_GB', label: 'English', short: 'EN' },
};

export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}
