import { allPlaceSlugs, directoryPath } from '@/lib/place-guide';
import { site } from '@/config/site';
import { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = site.baseUrl;
  const locales = ['zh', 'en', 'es'];
  const routes = [
    '', '/privacy-policy', '/terms-of-service', '/cookie-settings',
    directoryPath, '/guias/tazumal-arquitectura-museo',
    ...allPlaceSlugs.map(slug => `${directoryPath}/${slug}`),
  ];


  const sitemap: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const route of routes) {
      sitemap.push({
        url: `${baseUrl}/${locale}${route}`,
        changeFrequency: route === '' ? 'weekly' : 'monthly',
        priority: route === '' ? 1 : 0.5,
      });
    }
  }

  return sitemap;
}
