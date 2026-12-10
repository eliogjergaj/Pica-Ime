import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Flame, HeartHandshake, Timer, Wheat } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { buttonClass } from '@/components/ui/button';
import { localizedPath } from '@/i18n/routes';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n';

const pillarIcons = [Wheat, Timer, Flame, HeartHandshake];

export function AboutView({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const a = dict.aboutPage;
  return (
    <>
      <PageHeader
        eyebrow={a.eyebrow}
        title={a.h1}
        intro={a.intro}
        breadcrumbLabel={dict.nav.breadcrumb}
        breadcrumbs={[
          { name: dict.breadcrumbs.home, path: localizedPath('home', locale) },
          { name: dict.nav.about, path: localizedPath('about', locale) },
        ]}
        image={{ src: '/images/site/hero.jpg', alt: a.imageAlts.oven }}
      />

      {/* Story */}
      <section aria-labelledby="story-title" className="py-20 lg:py-28">
        <div className="container-page grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-lift">
            <Image src="/images/site/interior.jpg" alt={a.imageAlts.interior} fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
          </div>
          <div>
            <SectionHeading id="story-title" title={a.story.title} />
            {a.story.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="mt-5 text-lg leading-relaxed text-ink-soft">{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy + pillars */}
      <section aria-labelledby="philosophy-title" className="bg-cream-100 py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading id="philosophy-title" title={a.philosophy.title} text={a.philosophy.text} align="center" />
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {a.pillars.map((p, i) => {
              const Icon = pillarIcons[i] ?? Wheat;
              return (
                <li key={p.title} className="rounded-[var(--radius-card)] bg-white p-7 shadow-card ring-1 ring-ink/5">
                  <span className="grid size-12 place-items-center rounded-2xl bg-tomato-50 text-tomato-600">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="mt-5 text-xl font-medium">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Preparation steps */}
      <section aria-labelledby="prep-title" className="py-20 lg:py-28">
        <div className="container-page grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <SectionHeading id="prep-title" title={a.preparation.title} />
            <ol className="mt-10 space-y-7">
              {a.preparation.steps.map((s, i) => (
                <li key={s.title} className="flex gap-5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border border-tomato-600/30 font-display text-lg text-tomato-700">{i + 1}</span>
                  <div>
                    <h3 className="font-sans text-base font-semibold">{s.title}</h3>
                    <p className="mt-1 text-ink-soft">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[1.5rem]">
              <Image src="/images/site/tomatoes.jpg" alt={a.imageAlts.tomatoes} fill sizes="(min-width: 1024px) 280px, 50vw" className="object-cover" />
            </div>
            <div className="relative mt-12 aspect-[3/4] overflow-hidden rounded-[1.5rem]">
              <Image src="/images/site/table.jpg" alt={a.imageAlts.table} fill sizes="(min-width: 1024px) 280px, 50vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section aria-labelledby="promise-title" className="pb-20 lg:pb-28">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-[2rem] bg-tomato-700 px-8 py-14 text-center text-white sm:px-14 lg:py-20">
            <div className="grain pointer-events-none absolute inset-0 opacity-40" aria-hidden />
            <h2 id="promise-title" className="relative text-3xl font-medium sm:text-4xl">{a.commitment.title}</h2>
            <p className="relative mx-auto mt-5 max-w-2xl font-display text-xl leading-relaxed text-white/90 italic sm:text-2xl">“{a.commitment.text}”</p>
            <Link href={localizedPath('menu', locale)} className={buttonClass('cream', 'lg', 'relative mt-9')}>
              {a.cta}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
