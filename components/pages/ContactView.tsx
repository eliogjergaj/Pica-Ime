import { Mail, MessageCircle } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { ContactDetails } from '@/components/contact/ContactDetails';
import { ContactForm } from '@/components/contact/ContactForm';
import { MapEmbed } from '@/components/contact/MapEmbed';
import { InstagramIcon, FacebookIcon } from '@/components/ui/SocialIcons';
import { whatsappLink } from '@/config/restaurant';
import { getSettings } from '@/lib/data/settings';
import { localizedPath } from '@/i18n/routes';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n';

export async function ContactView({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const restaurant = await getSettings();
  const c = dict.contactPage;
  const pill = 'inline-flex h-11 items-center gap-2 rounded-full border border-ink/15 bg-white px-4 text-sm font-semibold transition hover:border-ink/40';
  return (
    <>
      <PageHeader
        eyebrow={c.eyebrow}
        title={c.h1}
        intro={c.intro}
        breadcrumbLabel={dict.nav.breadcrumb}
        breadcrumbs={[
          { name: dict.breadcrumbs.home, path: localizedPath('home', locale) },
          { name: dict.nav.contact, path: localizedPath('contact', locale) },
        ]}
      />
      <section className="py-16 lg:py-20">
        <div className="container-page grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div className="space-y-10">
            <div className="rounded-3xl bg-white p-7 shadow-card sm:p-9">
              <h2 className="font-display text-2xl">{c.infoTitle}</h2>
              <div className="mt-7">
                <ContactDetails locale={locale} dict={dict} settings={restaurant} />
              </div>
              <div className="mt-8 flex flex-wrap gap-2 border-t border-beige-200 pt-7">
                <a href={whatsappLink(restaurant.whatsappNumber)} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full bg-olive-600 px-5 text-sm font-semibold text-white hover:bg-olive-700">
                  <MessageCircle className="size-4" aria-hidden />
                  {c.whatsapp}
                </a>
                <a href={`mailto:${restaurant.email}`} className={pill}>
                  <Mail className="size-4" aria-hidden />
                  {c.email}
                </a>
                <a href={restaurant.social.instagram} target="_blank" rel="noopener noreferrer" className={pill}>
                  <InstagramIcon className="size-4" />
                  Instagram
                </a>
                <a href={restaurant.social.facebook} target="_blank" rel="noopener noreferrer" className={pill}>
                  <FacebookIcon className="size-4" />
                  Facebook
                </a>
              </div>
            </div>
            <MapEmbed locale={locale} title={c.mapTitle} openLabel={c.openInMaps} geo={restaurant.geo} />
          </div>

          <div className="h-fit rounded-3xl bg-white p-7 shadow-card sm:p-9 lg:sticky lg:top-28">
            <h2 className="font-display text-2xl">{c.form.title}</h2>
            <p className="mt-2 text-sm text-ink-soft">{c.form.intro}</p>
            <div className="mt-7">
              <ContactForm labels={{ ...c.form, errors: dict.checkout.errors }} />
            </div>
            {restaurant.isDemo ? <p className="mt-6 text-xs text-ink-muted">{dict.common.demoNotice}</p> : null}
          </div>
        </div>
      </section>
    </>
  );
}
