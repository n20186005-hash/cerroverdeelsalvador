import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Footer from '@/components/Footer';
import { places, type PlaceLocale, type PlaceSlug } from '@/lib/places';

const labels = {
  es: {back:'Volver a Cerro Verde', explore:'Qué descubrir', plan:'Planifica la visita', access:'Cómo llegar', tip:'Consejos para la visita', map:'Ver mapa del lugar', sources:'Fuentes oficiales', checked:'Información consultada: 29 de noviembre de 2026. Los horarios y servicios pueden cambiar.', other:'Otra visita en la región', language:'Idioma'},
  en: {back:'Back to Cerro Verde', explore:'What to discover', plan:'Plan your visit', access:'Getting there', tip:'Visitor tips', map:'View place map', sources:'Official sources', checked:'Information checked: 29 November 2026. Hours and services can change.', other:'Another regional visit', language:'Language'},
  zh: {back:'返回绿山指南', explore:'探索亮点', plan:'规划行程', access:'如何前往', tip:'参观建议', map:'查看此地点地图', sources:'官方资料', checked:'资料核对日期：2026 年 11 月 29 日。开放时间和服务可能变化。', other:'附近另一处目的地', language:'语言'},
} as const;
const base='https://cerroverdeelsalvador.com';
type Params = Promise<{locale:string; slug:string}>;
function getPlace(locale:string, slug:string) {
  if (!Object.hasOwn(labels, locale) || !Object.hasOwn(places, slug)) notFound();
  return {locale:locale as PlaceLocale, slug:slug as PlaceSlug, place:places[slug as PlaceSlug]};
}
export function generateStaticParams() { return Object.keys(places).map(slug => ({slug})); }
export async function generateMetadata({params}:{params:Params}):Promise<Metadata> {
  const {locale,slug}=await params; const p=getPlace(locale,slug); const c=p.place[p.locale];
  const url=(l:string)=>`${base}/${l}/lugares/${slug}`;
  return {title:`${c.name} | Cerro Verde`, description:c.intro, alternates:{canonical:url(locale),languages:{es:url('es'),en:url('en'),zh:url('zh'),'x-default':url('es')}}, openGraph:{title:c.name,description:c.intro,url:url(locale),type:'article'}, twitter:{card:'summary',title:c.name,description:c.intro}};
}
export default async function PlacePage({params}:{params:Params}) {
  const {locale,slug}=await params; const p=getPlace(locale,slug); setRequestLocale(locale);
  const c=p.place[p.locale], l=labels[p.locale];
  const related: Record<PlaceSlug, PlaceSlug> = {tazumal:'casa-blanca', 'casa-blanca':'tazumal', sihuatehuacan:'atecozol', atecozol:'sihuatehuacan', 'joya-de-ceren':'san-andres', 'san-andres':'joya-de-ceren', 'museo-regional-occidente':'montecristo', montecristo:'museo-regional-occidente', 'teatro-nacional-santa-ana':'cihuatan', cihuatan:'teatro-nacional-santa-ana', balboa:'apulo', apulo:'balboa', amapulapa:'apastepeque', apastepeque:'amapulapa', muna:'marte', marte:'muna', ichanmichen:'los-chorros', 'los-chorros':'ichanmichen', 'puerta-del-diablo':'walter-thilo-deininger', 'walter-thilo-deininger':'puerta-del-diablo', 'agua-fria':'altos-de-la-cueva', 'altos-de-la-cueva':'agua-fria', 'saburo-hirao':'costa-del-sol', 'costa-del-sol':'saburo-hirao', 'el-boqueron':'el-imposible', 'el-imposible':'el-boqueron', 'parque-infantil':'muelle-turistico-la-libertad', 'muelle-turistico-la-libertad':'parque-infantil', 'museo-regional-oriente':'museo-regional-occidente'};
  const other=related[p.slug];
  return <><header style={{background:"var(--bg-secondary)",color:"var(--text-primary)"}} className="px-4 py-5"><div className="max-w-4xl mx-auto"><a href={`/${locale}`} className="font-display font-semibold">Parque Natural Cerro Verde</a></div></header><main className="section-padding"><article className="max-w-4xl mx-auto" style={{color:'var(--text-primary)'}}>
    <a className="underline" href={`/${locale}`}>← {l.back}</a>
    <h1 className="font-display text-4xl sm:text-5xl font-semibold mt-8 mb-4">{c.name}</h1>
    <p className="text-xl mb-8" style={{color:'var(--text-secondary)'}}>{c.summary}</p>
    <p className="text-lg leading-relaxed">{c.intro}</p>
    {([[l.explore,c.experience],[l.plan,c.plan],[l.access,c.access],[l.tip,c.tip]] as const).map(([heading,body])=><section key={heading} className="mt-10"><h2 className="font-display text-2xl font-semibold mb-3">{heading}</h2><p className="leading-relaxed" style={{color:'var(--text-secondary)'}}>{body}</p>{heading===l.access && <a className="inline-block mt-4 underline" href={p.place.map}>{l.map} ↗</a>}</section>)}
    <section className="mt-10 border-t pt-6" style={{borderColor:'var(--border-color)'}}><h2 className="text-xl font-semibold mb-3">{l.sources}</h2><ul className="space-y-2">{p.place.sources.map(([name,url])=><li key={url}><a className="underline" href={url}>{name} ↗</a></li>)}</ul><p className="text-sm mt-4" style={{color:'var(--text-muted)'}}>{l.checked}</p></section>
    <p className="mt-8">{l.other}: <a className="underline" href={`/${locale}/lugares/${other}`}>{places[other][p.locale].name}</a></p>
    <nav aria-label={l.language} className="mt-6 flex gap-4"><a href={`/es/lugares/${slug}`}>Español</a><a href={`/en/lugares/${slug}`}>English</a><a href={`/zh/lugares/${slug}`}>中文</a></nav>
  </article></main>{p.slug==='tazumal' && ['es','en','zh'].includes(locale) && <aside data-tazumal-companion className="max-w-4xl mx-auto px-6 pb-12" style={{color:'var(--text-primary)'}}><a className="underline underline-offset-4" href={`/${locale}/guias/tazumal-arquitectura-museo`}>{({es:'Entender Tazumal: arquitectura y Museo Stanley H. Boggs',en:'Understand Tazumal: architecture and the Stanley H. Boggs Museum',zh:'看懂塔苏马尔：遗址建筑与博格斯博物馆'} as const)[p.locale]}</a></aside>}<Footer/></>;
}
