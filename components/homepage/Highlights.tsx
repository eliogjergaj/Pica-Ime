import Image from 'next/image';
import { Bike, ChefHat, Leaf, ScrollText, Smartphone } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { Dictionary } from '@/i18n';

const icons = [Leaf, ChefHat, ScrollText, Smartphone, Bike];

export function Highlights({ dict }: { dict: Dictionary }) {
  const h = dict.highlights;
  return (
    <section aria-labelledby="highlights-title" className="relative overflow-hidden bg-ink py-20 text-white lg:py-28">
      <div className="container-page grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:items-center">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] sm:aspect-[16/11] lg:aspect-[4/5]">
          <Image src="/images/site/cheese-pull.jpg" alt="" fill sizes="(min-width: 1024px) 520px, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" aria-hidden />
        </div>
        <div>
          <SectionHeading id="highlights-title" eyebrow={h.eyebrow} title={h.title} inverted />
          <ul className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {h.items.map((item, i) => {
              const Icon = icons[i] ?? Leaf;
              return (
                <li key={item.title} className={i === h.items.length - 1 ? 'sm:col-span-2' : undefined}>
                  <div className="flex gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/8 text-tomato-400 ring-1 ring-white/10">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <div>
                      <h3 className="font-sans text-base font-semibold text-white">{item.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-white/65">{item.text}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
