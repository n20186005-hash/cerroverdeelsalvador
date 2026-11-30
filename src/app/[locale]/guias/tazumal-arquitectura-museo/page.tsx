import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Footer from '@/components/Footer';
import articles from '@/lib/tazumal-companion.json';

const base='https://cerroverdeelsalvador.com';
const slug='tazumal-arquitectura-museo';
type Locale=keyof typeof articles;
type Params=Promise<{locale:string}>;
function getArticle(locale:string){if(!Object.hasOwn(articles,locale))notFound();return articles[locale as Locale];}
export async function generateMetadata({params}:{params:Params}):Promise<Metadata>{
 const {locale}=await params;const c=getArticle(locale);const url=(l:string)=>`${base}/${l}/guias/${slug}`;
 return {title:`${c.title} | Cerro Verde`,description:c.description,alternates:{canonical:url(locale),languages:{es:url('es'),en:url('en'),zh:url('zh'),'x-default':url('es')}},openGraph:{title:c.title,description:c.description,url:url(locale),type:'article'},twitter:{card:'summary',title:c.title,description:c.description}};
}
export default async function TazumalCompanionPage({params}:{params:Params}){
 const {locale}=await params;const c=getArticle(locale);setRequestLocale(locale);
 const label=({es:'Idioma',en:'Language',zh:'语言'} as const)[locale as Locale];
 return <><header style={{background:"var(--bg-secondary)",color:"var(--text-primary)"}} className="px-4 py-5"><div className="max-w-4xl mx-auto"><a href={`/${locale}`} className="font-display font-semibold">Parque Natural Cerro Verde</a></div></header><main className="section-padding"><article className="max-w-4xl mx-auto" style={{color:'var(--text-primary)'}}>
 <nav aria-label={label} className="mb-8 flex flex-wrap gap-4"><a href={`/es/guias/${slug}`} lang="es">Español</a><a href={`/en/guias/${slug}`} lang="en">English</a><a href={`/zh/guias/${slug}`} lang="zh">中文</a></nav>
 <h1 className="font-display text-4xl sm:text-5xl font-semibold mb-8">{c.title}</h1>
 <div data-tazumal-companion-content dangerouslySetInnerHTML={{__html:c.html}}/>
 </article></main><Footer/></>;
}
