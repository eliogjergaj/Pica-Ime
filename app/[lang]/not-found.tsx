import Link from 'next/link';
import { buttonClass } from '@/components/ui/button';

/**
 * Rendered inside the locale layout when notFound() is called. The locale is not passed to
 * not-found files, so the copy is bilingual.
 */
export default function NotFound() {
  return (
    <section className="grid min-h-[70vh] place-items-center px-6 pt-28 pb-20 text-center">
      <div className="max-w-lg">
        <p className="font-display text-7xl font-medium text-tomato-600">404</p>
        <h1 className="mt-4 text-3xl font-medium">Faqja nuk u gjet · <span lang="en">Page not found</span></h1>
        <p className="mt-3 text-ink-soft">Faqja që kërkoni nuk ekziston ose është zhvendosur.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/sq/" className={buttonClass('primary', 'md')}>Kthehu në kreu</Link>
          <Link href="/en/" className={buttonClass('secondary', 'md')} lang="en">Go to homepage</Link>
        </div>
      </div>
    </section>
  );
}
