import { setRequestLocale } from 'next-intl/server';
import { site, heroImageUrl } from '@/config/site';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import VisitorInfo from '@/components/VisitorInfo';
import Intro from '@/components/Intro';
import WeatherSection from '@/components/WeatherSection';
import AboutSection from '@/components/AboutSection';
import BasicInfo from '@/components/BasicInfo';
import HistoryTimeline from '@/components/HistoryTimeline';
import RouteSection from '@/components/RouteSection';
import HoursSection from '@/components/HoursSection';
import TicketsSection from '@/components/TicketsSection';
import TransportSection from '@/components/TransportSection';
import ServicesSection from '@/components/ServicesSection';
import Gallery from '@/components/Gallery';
import Reviews from '@/components/Reviews';
import MapEmbed from '@/components/MapEmbed';
import { placeLabels } from '@/lib/place-labels';
import { westernPlaces } from '@/lib/place-guide';
import type { PlaceLocale } from '@/lib/places';
import NearbySection from '@/components/NearbySection';
import SeasonsSection from '@/components/SeasonsSection';
import PersonasSection from '@/components/PersonasSection';
import ItinerarySection from '@/components/ItinerarySection';
import ScienceSection from '@/components/ScienceSection';
import FaqSection from '@/components/FaqSection';
import SourcesSection from '@/components/SourcesSection';
import Footer from '@/components/Footer';
import { fetchWeatherData, WeatherData } from '@/lib/weather';

const touristAttractionLd = {
  '@context': 'https://schema.org',
  '@type': 'TouristAttraction',
  '@id': `${site.baseUrl}/#attraction`,
  name: site.fullName,
  alternateName: [
    site.shortName,
    site.fullNameZh,
    `${site.city} ${site.fullName}`,
  ],
  description: `Comprehensive visitor guide to ${site.fullName} in ${site.city}, ${site.region}, ${site.country}. National park on an extinct volcano with cloud forest and viewpoints over ${site.landmark1} and ${site.landmark2}.`,
  url: site.baseUrl,
  image: [heroImageUrl],
  isAccessibleForFree: false,
  telephone: site.phone,
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.fullName,
    addressLocality: site.city,
    addressRegion: site.region,
    addressCountry: site.countryCode,
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: site.latitude,
    longitude: site.longitude,
  },
  hasMap: site.mapsUrl,
  sameAs: [site.mapsUrl, site.tourismUrl],
};

const hikingNotice = {
  es: {
    title: 'Antes de subir a los volcanes',
    santa: 'Santa Ana (Ilamatepec): dificultad media (5/10).',
    izalco: 'Izalco: ascenso exigente y complejo, más difícil que Santa Ana.',
    health: 'No se recomienda el ascenso a personas con dolor de rodillas, hipertensión, problemas cardíacos u otras condiciones que puedan agravarse con el esfuerzo. Consulta a un profesional de salud antes de decidir y habla con el guía sobre tu condición.',
    credit: 'Recomendación de salud: Lic. José Antonio Méndez Molina, presidente de ASOTUR-El Salvador, por comunicación directa.',
    sources: 'Fuentes sobre dificultad:',
    santaLink: 'Ministerio de Medio Ambiente (Santa Ana)',
    izalcoLink: 'El Salvador Travel (Izalco)',
  },
  en: {
    title: 'Before hiking the volcanoes',
    santa: 'Santa Ana (Ilamatepec): moderate difficulty (5/10).',
    izalco: 'Izalco: a demanding, complex ascent, harder than Santa Ana.',
    health: 'The ascent is not recommended for people with knee pain, high blood pressure, heart problems or other conditions that exertion could worsen. Consult a health professional before deciding and tell your guide about your condition.',
    credit: 'Health advice provided directly by Lic. José Antonio Méndez Molina, president of ASOTUR-El Salvador.',
    sources: 'Difficulty sources:',
    santaLink: 'Ministry of Environment (Santa Ana)',
    izalcoLink: 'El Salvador Travel (Izalco)',
  },
  zh: {
    title: '登山前请注意',
    santa: '圣安娜火山（Ilamatepec）：中等难度（5/10）。',
    izalco: '伊萨尔科火山：攀登艰辛且复杂，难度高于圣安娜火山。',
    health: '不建议膝盖疼痛、高血压、心脏问题或患有其他可能因体力活动而加重的疾病的人登山。决定前请咨询医疗专业人员，并向向导说明身体状况。',
    credit: '健康建议由萨尔瓦多旅游经营者协会（ASOTUR-El Salvador）主席 José Antonio Méndez Molina 先生直接提供。',
    sources: '难度信息来源：',
    santaLink: '环境部（圣安娜火山）',
    izalcoLink: 'El Salvador Travel（伊萨尔科火山）',
  },
} as const;

/** 服务端取天气初始数据（静态生成前获取一次；失败时由前端组件按缓存回退拉取） */
async function getInitialWeather(): Promise<WeatherData | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 7000);
  try {
    return await fetchWeatherData(controller.signal);
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const language = locale as PlaceLocale;
  const nearbyHighlights = ['santa-ana-volcan', 'izalco-volcan', 'lago-coatepeque', 'catedral-santa-ana', 'ataco', 'playa-los-cobanos'];
  const initialWeather = await getInitialWeather();
  const notice = hikingNotice[locale as keyof typeof hikingNotice] ?? hikingNotice.es;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(touristAttractionLd) }} />
      <Header />
      <main>
        <Hero />
        <section aria-labelledby="hiking-notice-title" className="px-4 sm:px-6 pt-8">
          <div className="max-w-4xl mx-auto rounded-xl border p-6 sm:p-8" style={{ borderColor: 'var(--accent)', background: 'var(--bg-tertiary)', color: 'var(--text-primary)' }}>
            <h2 id="hiking-notice-title" className="font-display text-xl sm:text-2xl font-semibold mb-4">{notice.title}</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>{notice.santa}</li>
              <li>{notice.izalco}</li>
            </ul>
            <p className="mt-4 leading-relaxed">{notice.health}</p>
            <p className="mt-4 text-sm leading-relaxed">{notice.credit}</p>
            <p className="mt-2 text-sm leading-relaxed">
              {notice.sources}{' '}
              <a className="underline" href="https://www.ambiente.gob.sv/volcan-de-santa-ana-conquista-el-volcan-mas-alto-de-el-salvador/">{notice.santaLink}</a>
              {' · '}
              <a className="underline" href="https://elsalvador.travel/article/a-family-day-at-the-cerro-verde-natural-park/es/">{notice.izalcoLink}</a>
            </p>
          </div>
        </section>
        <VisitorInfo />
        <Intro />
        <WeatherSection locale={locale} initial={initialWeather} />
        <AboutSection />
        <BasicInfo />
        <HistoryTimeline />
        <RouteSection />
        <HoursSection />
        <TicketsSection />
        <TransportSection />
        <ServicesSection />
        <Gallery />
        <Reviews />
        <MapEmbed />
        <NearbySection />
        <section aria-labelledby="nearby-guides" className="max-w-5xl mx-auto px-4 sm:px-6 pb-12">
          <h2 id="nearby-guides" className="font-display text-2xl font-semibold mb-4">{placeLabels[language].directory}</h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {nearbyHighlights.map(slug => <li key={slug}>
              <a className="block rounded-lg border px-4 py-3 underline underline-offset-4" style={{ borderColor: 'var(--border-color)', background: 'var(--card-bg)' }} href={`/${locale}/lugares/${slug}`}>
                {westernPlaces[slug].names[language]}
              </a>
            </li>)}
          </ul>
          <a className="mt-4 inline-block underline underline-offset-4" href={`/${locale}/lugares`}>
            {{ es: 'Ver todos los lugares', en: 'See all places', zh: '查看全部周边景点' }[language]} →
          </a>
        </section>
        <section className="px-4 sm:px-6 pb-12"><div className="max-w-5xl mx-auto"><h2 className="font-display text-2xl font-semibold mb-4">{locale === 'zh' ? '探索其他目的地' : locale === 'en' ? 'Explore other destinations' : 'Descubre otros destinos'}</h2><ul className="space-y-3"><li><a className="underline" href={`/${locale}/lugares/tazumal`}>{locale === 'zh' ? '塔苏马尔考古公园' : locale === 'en' ? 'Tazumal Archaeological Park' : 'Parque Arqueológico Tazumal'}</a></li><li><a className="underline" href={`/${locale}/lugares/sihuatehuacan`}>{locale === 'zh' ? '西瓦特瓦坎休闲公园' : locale === 'en' ? 'Sihuatehuacán Recreational Park' : 'Parque Recreativo Sihuatehuacán'}</a></li><li><a className="underline" href={`/${locale}/lugares/casa-blanca`}>{locale === 'zh' ? '卡萨布兰卡考古公园' : locale === 'en' ? 'Casa Blanca Archaeological Park' : 'Parque Arqueológico Casa Blanca'}</a></li><li><a className="underline" href={`/${locale}/lugares/atecozol`}>{locale === 'zh' ? '阿特科索尔休闲公园' : locale === 'en' ? 'Atecozol Recreational Park' : 'Parque Recreativo Atecozol'}</a></li><li><a className="underline" href={`/${locale}/lugares/joya-de-ceren`}>{locale === 'zh' ? '霍亚德塞伦考古公园' : locale === 'en' ? 'Joya de Cerén Archaeological Park' : 'Parque Arqueológico Joya de Cerén'}</a></li><li><a className="underline" href={`/${locale}/lugares/san-andres`}>{locale === 'zh' ? '圣安德烈斯考古公园' : locale === 'en' ? 'San Andrés Archaeological Park' : 'Parque Arqueológico San Andrés'}</a></li><li><a className="underline" href={`/${locale}/lugares/museo-regional-occidente`}>{locale === 'zh' ? '萨尔瓦多西部地区博物馆' : locale === 'en' ? 'Museum of the Western Region' : 'Museo Regional de Occidente'}</a></li><li><a className="underline" href={`/${locale}/lugares/montecristo`}>{locale === 'zh' ? '蒙特克里斯托国家公园' : locale === 'en' ? 'Montecristo National Park' : 'Parque Nacional Montecristo'}</a></li><li><a className="underline" href={`/${locale}/lugares/teatro-nacional-santa-ana`}>{locale === 'zh' ? '圣安娜国家剧院' : locale === 'en' ? 'Santa Ana National Theatre' : 'Teatro Nacional de Santa Ana'}</a></li><li><a className="underline" href={`/${locale}/lugares/cihuatan`}>{locale === 'zh' ? '西瓦坦考古公园' : locale === 'en' ? 'Cihuatán Archaeological Park' : 'Parque Arqueológico Cihuatán'}</a></li><li><a className="underline" href={`/${locale}/lugares/balboa`}>{locale === 'zh' ? '巴尔博亚自然公园' : locale === 'en' ? 'Balboa Natural Park' : 'Parque Natural Balboa'}</a></li><li><a className="underline" href={`/${locale}/lugares/apulo`}>{locale === 'zh' ? '阿普洛休闲公园' : locale === 'en' ? 'Apulo Recreational Park' : 'Parque Recreativo Apulo'}</a></li><li><a className="underline" href={`/${locale}/lugares/amapulapa`}>{locale === 'zh' ? '阿马普拉帕休闲公园' : locale === 'en' ? 'Amapulapa Recreational Park' : 'Parque Recreativo Amapulapa'}</a></li><li><a className="underline" href={`/${locale}/lugares/apastepeque`}>{locale === 'zh' ? '阿帕斯特佩克湖休闲公园' : locale === 'en' ? 'Laguna de Apastepeque Recreational Park' : 'Parque Recreativo Laguna de Apastepeque'}</a></li><li><a className="underline" href={`/${locale}/lugares/muna`}>{locale === 'zh' ? '国家人类学博物馆 MUNA' : locale === 'en' ? 'National Museum of Anthropology (MUNA)' : 'Museo Nacional de Antropología (MUNA)'}</a></li><li><a className="underline" href={`/${locale}/lugares/marte`}>{locale === 'zh' ? '萨尔瓦多艺术博物馆 MARTE' : locale === 'en' ? 'Salvadoran Museum of Art (MARTE)' : 'Museo de Arte de El Salvador (MARTE)'}</a></li><li><a className="underline" href={`/${locale}/lugares/ichanmichen`}>{locale === 'zh' ? '伊昌米琴休闲公园' : locale === 'en' ? 'Ichanmichen Recreational Park' : 'Parque Recreativo Ichanmichen'}</a></li><li><a className="underline" href={`/${locale}/lugares/los-chorros`}>{locale === 'zh' ? '洛斯乔罗斯休闲公园' : locale === 'en' ? 'Los Chorros Recreational Park' : 'Parque Recreativo Los Chorros'}</a></li><li><a className="underline" href={`/${locale}/lugares/puerta-del-diablo`}>{locale === 'zh' ? '魔鬼之门自然公园' : locale === 'en' ? 'Puerta del Diablo Natural Park' : 'Parque Natural Puerta del Diablo'}</a></li><li><a className="underline" href={`/${locale}/lugares/walter-thilo-deininger`}>{locale === 'zh' ? '瓦尔特·蒂洛·戴宁格冒险公园' : locale === 'en' ? 'Walter Thilo Deininger Adventure Park' : 'Parque de Aventuras Walter Thilo Deininger'}</a></li><li><a className="underline" href={`/${locale}/lugares/agua-fria`}>{locale === 'zh' ? "阿瓜弗里亚休闲公园" : locale === 'en' ? "Agua Fría Recreational Park" : "Parque Recreativo Agua Fría"}</a></li><li><a className="underline" href={`/${locale}/lugares/altos-de-la-cueva`}>{locale === 'zh' ? "阿尔托斯德拉库埃瓦休闲公园" : locale === 'en' ? "Altos de la Cueva Recreational Park" : "Parque Recreativo Altos de la Cueva"}</a></li><li><a className="underline" href={`/${locale}/lugares/saburo-hirao`}>{locale === 'zh' ? "萨布罗·希劳自然公园" : locale === 'en' ? "Saburo Hirao Natural Park" : "Parque Natural Saburo Hirao"}</a></li><li><a className="underline" href={`/${locale}/lugares/costa-del-sol`}>{locale === 'zh' ? "太阳海岸休闲公园" : locale === 'en' ? "Costa del Sol Recreational Park" : "Parque Recreativo Costa del Sol"}</a></li><li><a className="underline" href={`/${locale}/lugares/el-boqueron`}>{locale === 'zh' ? "埃尔博克龙国家公园" : locale === 'en' ? "El Boquerón National Park" : "Parque Nacional El Boquerón"}</a></li><li><a className="underline" href={`/${locale}/lugares/el-imposible`}>{locale === 'zh' ? "埃尔因波西布莱国家公园" : locale === 'en' ? "El Imposible National Park" : "Parque Nacional El Imposible"}</a></li><li><a className="underline" href={`/${locale}/lugares/parque-infantil`}>{locale === 'zh' ? "儿童游乐公园" : locale === 'en' ? "Children’s Amusement Park" : "Parque Infantil de Diversiones"}</a></li><li><a className="underline" href={`/${locale}/lugares/muelle-turistico-la-libertad`}>{locale === 'zh' ? "拉利伯塔德旅游码头" : locale === 'en' ? "La Libertad Tourist Pier" : "Muelle Turístico del Puerto de La Libertad"}</a></li><li><a className="underline" href={`/${locale}/lugares/museo-regional-oriente`}>{locale === 'zh' ? "萨尔瓦多东部地区博物馆" : locale === 'en' ? "Museum of the Eastern Region" : "Museo Regional de Oriente"}</a></li></ul></div></section>
        <SeasonsSection />
        <PersonasSection />
        <ItinerarySection />
        <ScienceSection />
        <FaqSection />
        <SourcesSection />
      </main>
      <Footer />
    </>
  );
}
