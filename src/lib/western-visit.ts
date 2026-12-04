import type { PlaceLocale } from './places';
import data from './western-visit-details.json';

type Localized = Record<PlaceLocale, string>;
type Visit = { history: string; route: string[]; note: string };
const details: Record<string, { management: string } & Record<PlaceLocale, Visit>> = data;

const management: Record<string, Localized> = {
  MARN: {
    es: 'El Ministerio de Medio Ambiente y Recursos Naturales (MARN) está a cargo del área natural protegida.',
    en: 'The Ministry of Environment and Natural Resources (MARN) oversees the protected area.',
    zh: '环境与自然资源部（MARN）负责保护区管理。',
  },
  ASA: {
    es: 'La Autoridad Salvadoreña del Agua (ASA) regula el dominio público hídrico de la cuenca. Los accesos ribereños se organizan por separado.',
    en: 'The Salvadoran Water Authority (ASA) regulates the basin’s public waters. Lakeside access is arranged separately by site.',
    zh: '萨尔瓦多水务局（ASA）负责流域公共水域监管。湖岸入口由各处分别安排。',
  },
  'DIO-SA': {
    es: 'El templo pertenece a la Diócesis de Santa Ana. Consulta con la comunidad parroquial para visitar el interior.',
    en: 'The church belongs to the Diocese of Santa Ana. Ask the parish about visiting the interior.',
    zh: '教堂隶属圣安娜教区。入内参观可向当地堂区咨询。',
  },
  'DIO-SO': {
    es: 'El templo pertenece a la Diócesis de Sonsonate. La comunidad parroquial se ocupa de la vida litúrgica del recinto.',
    en: 'The church belongs to the Diocese of Sonsonate. The parish oversees worship at the church.',
    zh: '教堂隶属松索纳特教区，礼拜活动由当地堂区安排。',
  },
  PARISH: {
    es: 'La parroquia de Santiago Apóstol atiende el templo y organiza sus actividades religiosas.',
    en: 'Santiago Apóstol parish looks after the church and organizes its services.',
    zh: '圣雅各堂区负责教堂日常事务和礼拜活动。',
  },
  CENDEPESCA: {
    es: 'El Centro de Desarrollo de la Pesca y la Acuicultura (CENDEPESCA) interviene en la regulación de la pesca de la laguna.',
    en: 'The Center for Fisheries and Aquaculture Development (CENDEPESCA) regulates fishing at the lagoon.',
    zh: '渔业与水产养殖发展中心（CENDEPESCA）负责湖区捕捞监管。',
  },
  WETLAND: {
    es: 'El MARN documenta este humedal en la Reserva de Biosfera Apaneca–Ilamatepec. En el pueblo puedes consultar el acceso a la ribera.',
    en: 'MARN lists this wetland within the Apaneca–Ilamatepec Biosphere Reserve. Ask in town about shore access.',
    zh: '环境与自然资源部（MARN）将这片湿地列入阿帕内卡—伊拉马特佩克生物圈保护区。湖岸入口可在镇上咨询。',
  },
  LOCAL: {
    es: 'La visita se organiza desde Juayúa. Consulta el punto de entrada habilitado con los guías u operadores locales antes de bajar al cauce.',
    en: 'Visits are arranged from Juayúa. Ask a local guide or operator which entrance is open before going down to the stream.',
    zh: '瀑布行程从瓦尤阿安排。下到溪边前，先向当地向导或运营者问清开放的入口。',
  },
  PRIVATE: {
    es: 'El complejo Termales de Santa Teresa atiende las visitas y administra el acceso a sus instalaciones.',
    en: 'The Santa Teresa Hot Springs resort handles visits and access to its facilities.',
    zh: '圣特雷莎温泉度假区负责接待游客与设施入场管理。',
  },
  RAIL: {
    es: 'La Alcaldía de Sonsonate y la Comisión Ejecutiva Portuaria Autónoma (CEPA) colaboraron en la puesta en marcha del museo ferroviario.',
    en: 'Sonsonate’s municipal government and the Autonomous Executive Port Commission (CEPA) worked together to establish the railway museum.',
    zh: '松索纳特市政府与自治港务委员会（CEPA）合作设立了铁路博物馆。',
  },
  GUIJA: {
    es: 'En el lado salvadoreño, el MARN tiene jurisdicción sobre el área protegida San Diego y San Felipe Las Barras. La Comisión Ejecutiva Hidroeléctrica del Río Lempa también tiene competencias en el lago.',
    en: 'On the Salvadoran side, MARN oversees the San Diego and San Felipe Las Barras protected area. The Lempa River hydroelectric commission also has responsibilities on the lake.',
    zh: '在萨尔瓦多一侧，环境与自然资源部负责圣迭戈及圣费利佩拉斯巴拉斯保护区。伦帕河水电委员会也承担湖区相关管理职责。',
  },
};

const municipalities: Record<string, string> = {
  'MUNI-SA': 'Santa Ana Centro', 'MUNI-AT': 'Ahuachapán Centro', 'MUNI-AH': 'Ahuachapán Centro',
  'MUNI-SN': 'Sonsonate Norte', 'MUNI-SE': 'Sonsonate Este',
  'MUNI-SC': 'Sonsonate Centro', 'MUNI-SO': 'Sonsonate Oeste',
};

const managementByPlace: Partial<Record<string, Localized>> = {
  'laguna-el-espino': {
    es: 'La Alcaldía de Ahuachapán Centro impulsa la recuperación de la laguna con apoyo técnico del MARN.',
    en: 'Ahuachapán Centro’s municipal government leads lagoon restoration with technical support from MARN.',
    zh: '阿瓦查潘中区市政府负责推进湖区修复，环境与自然资源部提供技术支持。',
  },
  'santa-ana-volcan': {
    es: 'El MARN se encarga del área protegida Los Volcanes. En el Parque Natural Cerro Verde, el ISTU coordina la atención al visitante y los guías locales informan sobre las salidas.',
    en: 'MARN oversees the Los Volcanes protected area. At Cerro Verde Natural Park, ISTU coordinates visitor services and local guides give departure information.',
    zh: '环境与自然资源部负责火山保护区管理。绿山自然公园由萨尔瓦多旅游局协调游客服务，当地向导提供出发安排。',
  },
  'palacio-municipal-santa-ana': {
    es: 'El Palacio Municipal es sede de la Alcaldía de Santa Ana Centro, que gestiona el uso del edificio.',
    en: 'City hall is the seat of Santa Ana Centro’s municipal government, which oversees the building’s use.',
    zh: '这座市政厅是圣安娜中区市政府的办公地点，由市政府管理使用。',
  },
};

export const westernVisitLabels = {
  es: { about: 'Sobre este lugar', route: 'Recorrido paso a paso', note: '¿Qué conviene tener en cuenta durante la visita?', photography: '¿Dónde puedo tomar fotos?', prepare: '¿Qué preparo antes de salir?' },
  en: { about: 'About this place', route: 'Step-by-step route', note: 'What should I keep in mind during the visit?', photography: 'Where can I take photos?', prepare: 'How should I prepare before leaving?' },
  zh: { about: '关于这处景点', route: '分步游览路线', note: '游览这处景点有什么需要留意？', photography: '在哪里拍照比较合适？', prepare: '出发前要做哪些准备？' },
};

export function westernVisit(slug: string, locale: PlaceLocale) {
  if (!Object.hasOwn(details, slug)) return;
  const entry = details[slug];
  const municipal = municipalities[entry.management];
  const municipalText = municipal && {
    es: `La Alcaldía de ${municipal} atiende los espacios públicos de este distrito.`,
    en: `The ${municipal} municipal government looks after public spaces in this district.`,
    zh: `当地街区的公共空间由 ${municipal} 市政府负责。`,
  }[locale];
  return {
    ...entry[locale],
    management: managementByPlace[slug]?.[locale] ?? management[entry.management]?.[locale] ?? municipalText,
  };
}
