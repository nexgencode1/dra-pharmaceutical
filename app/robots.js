import { getDatabase } from '../lib/db';

export default function robots() {
  const db = getDatabase();
  const baseUrl = db?.seoSettings?.canonicalUrl || 'https://drapharmaceutical.com';

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/admin/*', '/api/*'],
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: ['/admin', '/api/*'],
      },
      {
        userAgent: 'bingbot',
        allow: '/',
        disallow: ['/admin', '/api/*'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
