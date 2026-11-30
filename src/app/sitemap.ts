import { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://cerroverdeelsalvador.com';
  const locales = ['zh', 'en', 'es'];
  const routes = ['', '/privacy-policy', '/terms-of-service', '/cookie-settings', '/lugares/tazumal', '/guias/tazumal-arquitectura-museo', '/lugares/sihuatehuacan', '/lugares/casa-blanca', '/lugares/atecozol', '/lugares/joya-de-ceren', '/lugares/san-andres', '/lugares/museo-regional-occidente', '/lugares/montecristo', '/lugares/teatro-nacional-santa-ana', '/lugares/cihuatan', '/lugares/balboa', '/lugares/apulo', '/lugares/amapulapa', '/lugares/apastepeque', '/lugares/muna', '/lugares/marte', '/lugares/ichanmichen', '/lugares/los-chorros', '/lugares/puerta-del-diablo', '/lugares/walter-thilo-deininger', '/lugares/agua-fria', '/lugares/altos-de-la-cueva', '/lugares/saburo-hirao', '/lugares/costa-del-sol', '/lugares/el-boqueron', '/lugares/el-imposible', '/lugares/parque-infantil', '/lugares/muelle-turistico-la-libertad', '/lugares/museo-regional-oriente'];

  const sitemap: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const route of routes) {
      sitemap.push({
        url: `${baseUrl}/${locale}${route}`,
        lastModified: new Date(),
        changeFrequency: route === '' ? 'weekly' : 'monthly',
        priority: route === '' ? 1 : 0.5,
      });
    }
  }

  return sitemap;
}
