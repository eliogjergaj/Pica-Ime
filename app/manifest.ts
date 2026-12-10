import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'PICA IME – Pizzeria',
    short_name: 'PICA IME',
    start_url: '/sq/',
    display: 'standalone',
    background_color: '#FAF6EF',
    theme_color: siteConfig.themeColor,
    lang: 'sq-AL',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
