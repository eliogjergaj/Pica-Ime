import type { Metadata, Viewport } from 'next';
import { Fraunces, Inter } from 'next/font/google';
import '../globals.css';

const heading = Fraunces({ subsets: ['latin', 'latin-ext'], variable: '--font-heading', display: 'swap' });
const body = Inter({ subsets: ['latin', 'latin-ext'], variable: '--font-body', display: 'swap' });

export const metadata: Metadata = {
  title: { default: 'Paneli · PICA IME', template: '%s · Paneli PICA IME' },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: '#1e1b18' };

/** Separate root layout for the admin area (Albanian UI, never indexed). */
export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sq-AL" className={`${heading.variable} ${body.variable}`}>
      <body className="min-h-dvh bg-cream">{children}</body>
    </html>
  );
}
