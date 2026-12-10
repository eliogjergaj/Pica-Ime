import type { Metadata } from 'next';
import { Fraunces, Inter } from 'next/font/google';
import './globals.css';
import { LogoMark } from '@/components/ui/LogoMark';

const heading = Fraunces({ subsets: ['latin', 'latin-ext'], variable: '--font-heading', display: 'swap' });
const body = Inter({ subsets: ['latin', 'latin-ext'], variable: '--font-body', display: 'swap' });

export const metadata: Metadata = {
  title: 'Faqja nuk u gjet · Page not found | PICA IME',
  robots: { index: false },
};

/** Bilingual 404 for URLs outside any locale (e.g. /sq/about-us/ or /xyz/). */
export default function GlobalNotFound() {
  return (
    <html lang="sq-AL" className={`${heading.variable} ${body.variable}`}>
      <body className="grid min-h-dvh place-items-center bg-cream px-6">
        <main className="max-w-lg text-center">
          <LogoMark className="mx-auto size-16" />
          <p className="mt-8 font-display text-7xl font-medium text-tomato-600">404</p>
          <h1 className="mt-4 text-3xl font-medium">Faqja nuk u gjet</h1>
          <p className="mt-2 text-ink-soft">Faqja që kërkoni nuk ekziston ose është zhvendosur.</p>
          <p lang="en" className="mt-6 text-ink-muted">Page not found. The page you are looking for doesn’t exist or has moved.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="/sq/" className="inline-flex h-11 items-center rounded-full bg-tomato-600 px-6 text-sm font-semibold text-white hover:bg-tomato-700">Kthehu në kreu</a>
            <a href="/en/" lang="en" hrefLang="en" className="inline-flex h-11 items-center rounded-full border border-ink/15 bg-white px-6 text-sm font-semibold">Go to homepage</a>
          </div>
        </main>
      </body>
    </html>
  );
}
