import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Footer from '@/components/Footer';
import { site } from '@/config/site';
import type { PlaceLocale, PlaceSlug } from '@/lib/places';
import { allPlaceSlugs, directoryPath, guideLocales, guidePlace } from '@/lib/place-guide';
import { placeLabels, regionalAdvice } from '@/lib/place-labels';
import { westernVisit, westernVisitLabels } from '@/lib/western-visit';

type Params = Promise<{ locale: string; slug: string }>;

function getPlace(locale: string, slug: string) {
  if (!Object.hasOwn(placeLabels, locale)) notFound();
  const language = locale as PlaceLocale;
  const place = guidePlace(slug, language);
  if (!place) notFound();
  return { place, language };
}

export function generateStaticParams() {
  return allPlaceSlugs.map(slug => ({ slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  const { place } = getPlace(locale, slug);
  const url = (language: string) => `${site.baseUrl}/${language}${directoryPath}/${slug}`;
  const title = `${place.name} | Cerro Verde`;
  const images = place.photo ? [{ url: `${site.baseUrl}${place.photo.src}`, alt: place.name }] : undefined;
  return {
    title,
    description: place.intro,
    alternates: {
      canonical: url(locale),
      languages: { ...Object.fromEntries(guideLocales.map(language => [language, url(language)])), 'x-default': url('es') },
    },
    openGraph: { title, description: place.intro, url: url(locale), type: 'article', images },
    twitter: { card: images ? 'summary_large_image' : 'summary', title, description: place.intro, images },
  };
}

export default async function PlacePage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  const { place, language } = getPlace(locale, slug);
  setRequestLocale(locale);
  const l = placeLabels[language];
  const visit = westernVisit(slug, language);
  const visitLabels = westernVisitLabels[language];
  const mapLabel = visit ? `${l.map} · ${place.name}` : l.map;
  const related: Record<PlaceSlug, PlaceSlug> = {tazumal:'casa-blanca', 'casa-blanca':'tazumal', sihuatehuacan:'atecozol', atecozol:'sihuatehuacan', 'joya-de-ceren':'san-andres', 'san-andres':'joya-de-ceren', 'museo-regional-occidente':'montecristo', montecristo:'museo-regional-occidente', 'teatro-nacional-santa-ana':'cihuatan', cihuatan:'teatro-nacional-santa-ana', balboa:'apulo', apulo:'balboa', amapulapa:'apastepeque', apastepeque:'amapulapa', muna:'marte', marte:'muna', ichanmichen:'los-chorros', 'los-chorros':'ichanmichen', 'puerta-del-diablo':'walter-thilo-deininger', 'walter-thilo-deininger':'puerta-del-diablo', 'agua-fria':'altos-de-la-cueva', 'altos-de-la-cueva':'agua-fria', 'saburo-hirao':'costa-del-sol', 'costa-del-sol':'saburo-hirao', 'el-boqueron':'el-imposible', 'el-imposible':'el-boqueron', 'parque-infantil':'muelle-turistico-la-libertad', 'muelle-turistico-la-libertad':'parque-infantil', 'museo-regional-oriente':'museo-regional-occidente'};
  const regionalLinks: Record<string, string> = {
    'santa-ana-volcan': 'lago-coatepeque', 'izalco-volcan': 'santa-ana-volcan',
    'lago-coatepeque': 'santa-ana-volcan',
    'iglesia-santiago-chalchuapa': 'tazumal', 'laguna-cuscachapa': 'casa-blanca',
    'catedral-santa-ana': 'teatro-nacional-santa-ana',
    'parque-libertad-santa-ana': 'catedral-santa-ana',
    'palacio-municipal-santa-ana': 'parque-libertad-santa-ana',
    'calvario-santa-ana': 'catedral-santa-ana',
    'laguna-verde-apaneca': 'apaneca', 'laguna-las-ninfas': 'laguna-verde-apaneca',
    apaneca: 'laguna-verde-apaneca', ataco: 'apaneca',
    juayua: 'chorros-calera', 'chorros-calera': 'juayua',
    salcoatitan: 'juayua', nahuizalco: 'salcoatitan',
    ahuachapan: 'termales-santa-teresa', 'laguna-el-espino': 'ahuachapan', 'termales-santa-teresa': 'ahuachapan',
    'parque-central-izalco': 'iglesia-asuncion-izalco',
    'iglesia-asuncion-izalco': 'iglesia-dolores-izalco', 'iglesia-dolores-izalco': 'parque-central-izalco',
    'catedral-sonsonate': 'parque-central-sonsonate',
    'parque-central-sonsonate': 'museo-ferrocarril-sonsonate',
    'museo-ferrocarril-sonsonate': 'catedral-sonsonate',
    'barra-santiago': 'playa-metalio', 'playa-metalio': 'playa-los-cobanos', 'playa-los-cobanos': 'playa-metalio',
    'lago-guija': 'metapan', metapan: 'montecristo',
  };
  const otherSlug = related[slug as PlaceSlug] ?? regionalLinks[slug];
  const other = otherSlug && guidePlace(otherSlug, language);
  const url = (path: string) => `/${locale}${path}`;
  const legacy = 'summary' in place ? place : undefined;
  const advice = 'group' in place && place.group !== undefined ? regionalAdvice[language][place.group] : undefined;
  const extras = {
    es: { faq: 'Preguntas frecuentes', stay: 'Dónde alojarse', carry: 'Qué llevar y preparar', arrival: '¿Dónde empiezo la visita?', next: '¿Qué otra parada queda en la misma región?' },
    en: { faq: 'Frequently asked questions', stay: 'Where to stay', carry: 'What to bring and prepare', arrival: 'Where should I start the visit?', next: 'What other stop is in the same region?' },
    zh: { faq: '常见问题', stay: '住宿建议', carry: '出发前的准备', arrival: '从哪里开始游览？', next: '同一区域还可以去哪一站？' },
  }[language];

  const canonical = `${site.baseUrl}${url(`${directoryPath}/${slug}`)}`;
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TouristAttraction',
        '@id': `${canonical}#attraction`,
        name: place.name,
        description: place.intro,
        url: canonical,
        hasMap: place.map,
        address: place.area,
        image: place.photo ? `${site.baseUrl}${place.photo.src}` : undefined,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: site.fullName, item: `${site.baseUrl}${url('')}` },
          { '@type': 'ListItem', position: 2, name: l.directory, item: `${site.baseUrl}${url(directoryPath)}` },
          { '@type': 'ListItem', position: 3, name: place.name, item: canonical },
        ],
      },
    ],
  };

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
    <header style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} className="px-4 py-5">
      <div className="max-w-4xl mx-auto">
        <a href={url('')} className="font-display font-semibold">Parque Natural Cerro Verde</a>
      </div>
    </header>
    <main className="section-padding">
      <article className="max-w-4xl mx-auto" style={{ color: 'var(--text-primary)' }}>
        <nav className="flex flex-wrap gap-4">
          <a className="underline" href={url('')}>← {l.back}</a>
          <a className="underline" href={url(directoryPath)}>{l.directory}</a>
        </nav>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold mt-8 mb-4">{place.name}</h1>
        {legacy && <p className="text-xl mb-6" style={{ color: 'var(--text-secondary)' }}>{legacy.summary}</p>}
        <a className="inline-block underline mb-6" href={place.map}>{mapLabel} ↗</a>
        <p className="text-lg leading-relaxed">{place.intro}</p>

        {visit && <section id="about" className="mt-8 rounded-xl border p-6" style={{ borderColor: 'var(--border-color)', background: 'var(--card-bg)' }}>
          <h2 className="font-display text-2xl font-semibold mb-3">{visitLabels.about} · {place.name}</h2>
          {visit.management && <p className="font-semibold leading-relaxed">{visit.management}</p>}
          <p className="leading-relaxed mt-3">{visit.history}</p>
        </section>}

        <section className="mt-8 rounded-xl border p-6" style={{ borderColor: 'var(--border-color)', background: 'var(--card-bg)' }}>
          <h2 className="font-display text-2xl font-semibold mb-3">{l.information}</h2>
          <dl className="space-y-4">
            {!visit && place.operator && <div><dt className="font-semibold">{l.operator}</dt><dd>{place.operator}</dd></div>}
            <div>
              <dt className="font-semibold">{l.area}</dt>
              <dd>{place.area}, El Salvador</dd>
            </div>
          </dl>
        </section>

        {place.photo && [place.photo, ...(place.photo.additional ?? [])].map(photo => <figure className="mt-8" key={photo.src}>
          {/* A locally stored, attributed original or Wikimedia thumbnail. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo.src} alt={place.name} className="w-full max-h-[34rem] object-contain rounded-xl" />
          <figcaption className="text-sm mt-2" style={{ color: 'var(--text-secondary)' }}>
            <a className="underline" href={photo.source}>{photo.credit}</a>
            {photo.license && <> · {photo.licenseUrl ? <a className="underline" href={photo.licenseUrl}>{photo.license}</a> : photo.license}</>}
          </figcaption>
        </figure>)}

        {visit && <section id="route" className="mt-10 scroll-mt-8">
          <h2 className="font-display text-2xl font-semibold mb-3">{visitLabels.route}</h2>
          <ol className="list-decimal pl-6 space-y-3 leading-relaxed">
            {visit.route.map(step => <li key={step}>{step}</li>)}
          </ol>
        </section>}
        {legacy && <>
          <section className="mt-10">
            <h2 className="font-display text-2xl font-semibold mb-3">{l.explore}</h2>
            <p className="leading-relaxed">{legacy.experience}</p>
          </section>
          <section className="mt-10">
            <h2 className="font-display text-2xl font-semibold mb-3">{l.plan}</h2>
            <p className="leading-relaxed">{legacy.plan}</p>
          </section>
        </>}
        <section id="arrival" className="mt-10 scroll-mt-8">
          <h2 className="font-display text-2xl font-semibold mb-3">{l.access}</h2>
          <p className="leading-relaxed">{place.access}</p>
          <a className="inline-block mt-4 underline" href={place.map}>{mapLabel} ↗</a>
        </section>
        {legacy && <section className="mt-10">
          <h2 className="font-display text-2xl font-semibold mb-3">{l.tip}</h2>
          <p className="leading-relaxed">{legacy.tip}</p>
        </section>}
        {'photoTip' in place && <section id="photo-tips" className="mt-10 scroll-mt-8">
          <h2 className="font-display text-2xl font-semibold mb-3">{l.photoTip}</h2>
          <p className="leading-relaxed">{place.photoTip}</p>
        </section>}
        {advice && <section className="mt-10">
          <h2 className="font-display text-2xl font-semibold mb-3">{extras.stay}</h2>
          <p className="leading-relaxed">{advice.stay}</p>
        </section>}
        <section className="mt-10">
          <h2 className="font-display text-2xl font-semibold mb-3">{l.reviews}</h2>
          <a className="underline" href={place.map}>{l.googleReviews} ↗</a>
        </section>
        {place.sources.length > 0 && <section className="mt-10 border-t pt-6" style={{ borderColor: 'var(--border-color)' }}>
          <h2 className="text-xl font-semibold mb-3">{l.sources}</h2>
          <ul className="space-y-2">{place.sources.map(([name, link]) => <li key={link}><a className="underline" href={link}>{name} ↗</a></li>)}</ul>
        </section>}
        {advice && visit && <section className="mt-10">
          <h2 className="font-display text-2xl font-semibold mb-3">{extras.faq}</h2>
          <dl className="space-y-4">
            <div><dt className="font-semibold">{visitLabels.note}</dt><dd>{visit.note}</dd></div>
            <div><dt className="font-semibold">{visitLabels.prepare}</dt><dd>{advice.carry}</dd></div>
            <div><dt className="font-semibold">{visitLabels.photography}</dt><dd><a className="underline" href="#photo-tips">{l.photoTip} ↑</a></dd></div>
            <div><dt className="font-semibold">{advice.question}</dt><dd>{advice.answer}</dd></div>
            <div><dt className="font-semibold">{extras.arrival}</dt><dd><a className="underline" href="#arrival">{l.access} ↓</a> · {place.area}</dd></div>
            {other && <div><dt className="font-semibold">{extras.next}</dt><dd><a className="underline" href={url(`${directoryPath}/${otherSlug}`)}>{other.name}</a></dd></div>}
          </dl>
        </section>}
        {other && !advice && <p className="mt-8">{l.other} · <a className="underline" href={url(`${directoryPath}/${otherSlug}`)}>{other.name}</a></p>}
        <nav aria-label={l.language} className="mt-6 flex gap-4">
          <a href={`/es${directoryPath}/${slug}`} hrefLang="es">Español</a>
          <a href={`/en${directoryPath}/${slug}`} hrefLang="en">English</a>
          <a href={`/zh${directoryPath}/${slug}`} hrefLang="zh">中文</a>
        </nav>
      </article>
    </main>
    {slug === 'tazumal' && <aside data-tazumal-companion className="max-w-4xl mx-auto px-6 pb-12" style={{ color: 'var(--text-primary)' }}>
      <a className="underline underline-offset-4" href={url('/guias/tazumal-arquitectura-museo')}>{({
        es: 'Entender Tazumal: arquitectura y Museo Stanley H. Boggs',
        en: 'Understand Tazumal: architecture and the Stanley H. Boggs Museum',
        zh: '看懂塔苏马尔：遗址建筑与博格斯博物馆',
      })[language]}</a>
    </aside>}
    <Footer />
  </>;
}
