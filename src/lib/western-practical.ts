import type { PlaceLocale } from './places';
import data from './western-practical.json';

type Localized = Record<PlaceLocale, string>;
type Access = { type: Localized; hours: Localized; admission: Localized };

const outdoor = {
  es: 'Haz el recorrido con luz de día y deja margen para volver al acceso.',
  en: 'Visit in daylight and allow time to get back to the entrance.',
  zh: '请安排白天游览，并给返回入口留出时间。',
};
const street = {
  es: 'El paseo exterior se hace por calles y espacios públicos. Visita los interiores durante el horario de cada recinto.',
  en: 'The outdoor walk follows public streets and squares. Visit interiors during each venue’s hours.',
  zh: '外观游览沿公共街道和广场进行。入内参观按各场馆开放时间安排。',
};
const exterior = {
  es: 'El recorrido exterior por el espacio público es gratuito.',
  en: 'The outdoor walk through public space is free.',
  zh: '公共空间的外观步行游览免费。',
};
const church: Access = {
  type: { es: 'Templo católico', en: 'Catholic church', zh: '天主教堂' },
  hours: {
    es: 'Visita el exterior desde la calle. Para entrar, sigue el horario del templo y respeta los oficios.',
    en: 'View the exterior from the street. For an interior visit, follow the church’s schedule and give services priority.',
    zh: '街上可看教堂外观。入内请遵循教堂开放安排，礼拜时优先让出空间。',
  },
  admission: exterior,
};

const access: Record<string, Access> = {
  volcano: {
    type: { es: 'Senderismo volcánico guiado', en: 'Guided volcano hike', zh: '向导带领的火山徒步' },
    hours: {
      es: 'El parque abre todos los días de 08:00 a 20:00. La caminata tiene su propio horario de salida guiada.',
      en: 'The park opens daily from 08:00 to 20:00. Guided hikes have separate departure times.',
      zh: '公园每日 08:00–20:00 开放。火山徒步另有向导集合与出发时间。',
    },
    admission: {
      es: 'Cerro Verde: US$1.50 para nacionales y US$3 para extranjeros. Estacionamiento: US$1 para vehículos livianos y US$2 para pesados. Acuerda el costo de la caminata con el guía.',
      en: 'Cerro Verde admission is US$1.50 for Salvadorans and US$3 for foreign visitors. Parking is US$1 for light vehicles and US$2 for heavy vehicles. Arrange the hike cost with the guide.',
      zh: '绿山公园门票为萨尔瓦多游客 1.50 美元、外国游客 3 美元。轻型车停车 1 美元，重型车 2 美元。登山费用向向导咨询。',
    },
  },
  lake: {
    type: { es: 'Lago y miradores', en: 'Lake and viewpoints', zh: '湖泊与观景点' },
    hours: {
      es: 'Planifica la ribera con luz de día. Los establecimientos, embarcaderos y miradores con portón tienen su propio horario.',
      en: 'Plan the shore visit in daylight. Venues, boat landings and gated viewpoints have their own hours.',
      zh: '湖岸建议白天游览。湖畔商家、码头和设闸观景点各有开放安排。',
    },
    admission: {
      es: 'El costo depende del acceso elegido. Presupuesta por separado el ingreso a un recinto, el estacionamiento y el paseo en lancha.',
      en: 'Costs depend on the access point. Budget separately for venue admission, parking and boat trips.',
      zh: '费用按实际选用的入口或设施计算。场地门票、停车与乘船分别预算。',
    },
  },
  church,
  santiago: { ...church },
  square: {
    type: { es: 'Plaza pública', en: 'Public square', zh: '公共广场' },
    hours: street,
    admission: exterior,
  },
  civic: {
    type: { es: 'Edificio municipal histórico', en: 'Historic municipal building', zh: '市政历史建筑' },
    hours: {
      es: 'Contempla la fachada desde el Parque Libertad. En la entrada de la alcaldía se indica el horario de atención para trámites y acceso al edificio.',
      en: 'See the façade from Parque Libertad. The city hall entrance lists office hours and building access.',
      zh: '在自由公园即可欣赏市政厅外观。办事与建筑入内时段见市政厅入口。',
    },
    admission: exterior,
  },
  lagoon: {
    type: { es: 'Laguna y ribera', en: 'Lagoon and shoreline', zh: '潟湖与湖岸' },
    hours: outdoor,
    admission: {
      es: 'Los gastos de la salida dependen del acceso elegido y del transporte hasta la ribera. Acuerda el precio de la ida y vuelta si contratas un traslado.',
      en: 'Costs depend on the access point and transport to shore. Agree the round-trip fare if arranging a ride.',
      zh: '费用取决于选用的入口和到湖岸的交通。若约车上山或到湖边，先谈妥往返费用。',
    },
  },
  town: {
    type: { es: 'Paseo urbano', en: 'Town walk', zh: '城镇步行游览' },
    hours: street,
    admission: {
      es: 'El paseo por la vía pública es gratuito. Comidas, compras y actividades de cada negocio se pagan por separado.',
      en: 'Walking the public streets is free. Pay separately for meals, purchases and activities at individual businesses.',
      zh: '沿公共街道步行免费。餐饮、购物及各商家活动单独付费。',
    },
  },
  guided: {
    type: { es: 'Sendero y cascadas', en: 'Trail and waterfalls', zh: '步道与瀑布' },
    hours: {
      es: 'Organiza la salida con luz de día desde Juayúa y acuerda la hora de regreso con el guía local.',
      en: 'Arrange a daylight departure from Juayúa and agree on a return time with the local guide.',
      zh: '白天从瓦尤阿出发，先与当地向导约定返程时间。',
    },
    admission: {
      es: 'Pide un precio total por el recorrido y pregunta si incluye guía, traslado y entrada al sendero.',
      en: 'Ask for the total trip price and whether it includes a guide, transport and trail access.',
      zh: '先询问全程费用，并问清是否包含向导、接送及步道入场。',
    },
  },
  thermal: {
    type: { es: 'Balneario termal', en: 'Hot springs resort', zh: '温泉度假区' },
    hours: {
      es: 'Selecciona la hora de llegada con la recepción según tu modalidad de visita.',
      en: 'Arrange an arrival time with reception for your type of visit.',
      zh: '按所选的入场或住宿方式，与接待处约定到达时间。',
    },
    admission: {
      es: 'El pase de día, el alojamiento y los tratamientos se cotizan por separado. Pide a recepción el precio del plan que vas a usar.',
      en: 'Day access, overnight stays and treatments are priced separately. Ask reception for the price of your chosen option.',
      zh: '日间入场、住宿及理疗分别计价。选定项目后，向接待处查询对应费用。',
    },
  },
  rail: {
    type: { es: 'Museo ferroviario', en: 'Railway museum', zh: '铁路博物馆' },
    hours: {
      es: 'Coordina la visita con el museo, especialmente si viajas en grupo. La agenda de actividades se gestiona desde la antigua estación.',
      en: 'Arrange your visit with the museum, particularly for groups. The old station handles the events calendar.',
      zh: '团体参观请先与博物馆预约。活动安排由旧车站内的接待处负责。',
    },
    admission: {
      es: 'Consulta con recepción el costo de la modalidad que elijas, incluida cualquier actividad guiada.',
      en: 'Ask reception about the cost of your chosen visit, including any guided activity.',
      zh: '到接待处询问所选参观方式的费用，如需导览一并询价。',
    },
  },
  coast: {
    type: { es: 'Costa del Pacífico', en: 'Pacific coast', zh: '太平洋海岸' },
    hours: {
      es: 'Recorre la playa con luz de día. En la costa rocosa, ajusta el paseo a la marea y a los accesos señalizados.',
      en: 'Walk the beach in daylight. On rocky shores, plan around tides and use marked access points.',
      zh: '沿海滩步行宜安排在白天。走到岩岸时，要结合潮汐并使用有标识的出入口。',
    },
    admission: {
      es: 'El costo depende del acceso y de los servicios que uses. Estacionamiento, recintos privados y salidas en lancha tienen precios propios.',
      en: 'Costs depend on your access point and services. Parking, private venues and boat outings have separate prices.',
      zh: '费用按入口与实际使用的服务计算。停车、私人设施和乘船各自计价。',
    },
  },
};

const visitLinks: Record<string, { url: string; name: string }> = {
  'santa-ana-volcan': { url: 'https://istu.gob.sv/blog/2026/02/28/horarios-de-caminatas/', name: 'ISTU' },
  'izalco-volcan': { url: 'https://istu.gob.sv/blog/2026/02/28/horarios-de-caminatas/', name: 'ISTU' },
  'iglesia-santiago-chalchuapa': { url: 'https://proyectochalchuapa.wixsite.com/santiagoapostol/contact', name: 'Santiago Apóstol' },
  'termales-santa-teresa': { url: 'https://termalessantateresa.com/', name: 'Termales Santa Teresa' },
  'museo-ferrocarril-sonsonate': { url: 'https://cms.diarioelsalvador.com/dediversion/sonsonate-un-viaje-entre-historias-y-sabores-ancestrales/726395', name: 'Diario El Salvador' },
};

const hikeTimes: Record<string, Localized> = {
  'santa-ana-volcan': {
    es: 'El Ministerio de Turismo indica presentarse a las 08:30 para Ilamatepec. Consulta el calendario de salidas del ISTU y reserva con su guía autorizado en el +503 7245 5184.',
    en: 'The Ministry of Tourism lists 08:30 check-in for Ilamatepec. See ISTU’s departure calendar and reserve with its authorized guide at +503 7245 5184.',
    zh: '旅游部列出的伊拉马特佩克集合时间为 08:30。出发请查看 ISTU 的登山日程，可拨 +503 7245 5184 向授权向导预约。',
  },
  'izalco-volcan': {
    es: 'El Ministerio de Turismo indica presentarse a las 10:30 para Izalco. Consulta el calendario de salidas del ISTU y reserva con su guía autorizado en el +503 7245 5184.',
    en: 'The Ministry of Tourism lists 10:30 check-in for Izalco. See ISTU’s departure calendar and reserve with its authorized guide at +503 7245 5184.',
    zh: '旅游部列出的伊萨尔科集合时间为 10:30。出发请查看 ISTU 的登山日程，可拨 +503 7245 5184 向授权向导预约。',
  },
};

export const practicalLabels = {
  es: { explore: 'Explora el lugar', advice: 'Consejos para tu visita', features: 'Lo más destacado', type: 'Tipo de lugar', address: 'Dirección o punto de llegada', hours: 'Horario', admission: 'Entrada y precios', discover: 'Qué descubrir', rules: 'Antes de recorrerlo', directions: 'Dirección y mapa', reviews: 'Ver valoraciones en Google Maps', dayPlan: '¿Cuándo conviene ir?', budget: '¿Qué gastos debo prever?' },
  en: { explore: 'Explore the attraction', advice: 'Visit advice', features: 'Highlights', type: 'Attraction type', address: 'Address or arrival point', hours: 'Opening hours', admission: 'Admission and prices', discover: 'What to look for', rules: 'Before you visit', directions: 'Address and map', reviews: 'See ratings on Google Maps', dayPlan: 'When should I go?', budget: 'What costs should I budget for?' },
  zh: { explore: '景点导览', advice: '游览建议', features: '景点特色', type: '景点类型', address: '地址或到达点', hours: '开放时间', admission: '门票与费用', discover: '历史、建筑与观察重点', rules: '游览须知', directions: '地址与地图', reviews: '查看 Google 地图评分', dayPlan: '什么时候去比较合适？', budget: '需要预留哪些费用？' },
};

const visitData: Record<string, { kind: string; address: Localized } & Record<PlaceLocale, { tagline: string; tip: string; highlight: string }>> = data;

export function westernPractical(slug: string, locale: PlaceLocale) {
  if (!Object.hasOwn(visitData, slug)) return;
  const item = visitData[slug];
  const info = access[item.kind];
  return {
    ...item[locale],
    address: item.address[locale],
    type: info.type[locale],
    hours: info.hours[locale],
    admission: info.admission[locale],
    timetable: hikeTimes[slug]?.[locale],
    shortHours: item.kind === 'volcano' ? `08:00–20:00 · ${locale === 'zh' ? '绿山自然公园' : 'Cerro Verde'}` : undefined,
    link: visitLinks[slug],
  };
}
