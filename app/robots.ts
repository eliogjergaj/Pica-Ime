import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/config/site';
import { localizedPath } from '@/i18n/routes';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // Checkout pages hold no public content (they are also noindex).
        disallow: [localizedPath('checkout', 'sq'), localizedPath('checkout', 'en'), '/api/', '/admin/'],
      },
    ],
    sitemap: absoluteUrl('/sitemap.xml'),
  };
}
