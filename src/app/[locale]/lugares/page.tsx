import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Footer from '@/components/Footer';
import { site } from '@/config/site';
import { places, type PlaceLocale } from '@/lib/places';
import { guideLocales, westernPlaces, directoryPath } from '@/lib/place-guide';
import { placeLabels } from '@/lib/place-labels';

type Params = Promise<{ locale: PlaceLocale }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  if (!Object.hasOwn(placeLabels, locale)) notFound();
  const labels = placeLabels[locale];
  const url = (language: string) => `${site.baseUrl}/${language}${directoryPath}`;
  return {
    title: labels.directory,
    description: labels.indexIntro,
    alternates: {
      canonical: url(locale),
      languages: { ...Object.fromEntries(guideLocales.map(language => [language, url(language)])), 'x-default': url('es') },
    },
  };
}

export default async function Directory({ params }: { params: Params }) {
  const { locale } = await params;
  if (!Object.hasOwn(placeLabels, locale)) notFound();
  setRequestLocale(locale);
  const labels = placeLabels[locale];
  const groups = labels.groups.map((name, index) => ({
    name,
    entries: index === 5
      ? Object.entries(places).map(([slug, place]) => ({ slug, name: place[locale].name }))
      : Object.entries(westernPlaces)
        .filter(([, place]) => place.group === index)
        .map(([slug, place]) => ({ slug, name: place.names[locale] })),
  }));

  return <>
    <main className="section-padding" style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      <div className="max-w-5xl mx-auto">
        <a className="underline" href={`/${locale}`}>← {labels.back}</a>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold mt-6 mb-4">{labels.directory}</h1>
        <p className="max-w-2xl" style={{ color: 'var(--text-secondary)' }}>{labels.indexIntro}</p>
        <nav aria-label={labels.language} className="flex gap-4 mt-6">
          <a className="underline" href="/es/lugares" hrefLang="es">Español</a>
          <a className="underline" href="/en/lugares" hrefLang="en">English</a>
          <a className="underline" href="/zh/lugares" hrefLang="zh">中文</a>
        </nav>
        <div className="grid md:grid-cols-2 gap-6 mt-10">
          {groups.map(group => <section key={group.name} className="rounded-xl p-6 border" style={{ background: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>
            <h2 className="font-display text-2xl font-semibold mb-4">{group.name}</h2>
            <ul className="space-y-3">
              {group.entries.map(place => <li key={place.slug}><a className="underline underline-offset-4" href={`/${locale}/lugares/${place.slug}`}>{place.name}</a></li>)}
            </ul>
          </section>)}
        </div>
      </div>
    </main>
    <Footer />
  </>;
}
