import { places, type PlaceLocale, type PlaceSlug } from './places';
import newPlaces from './western-places.json';
import photos from './place-photos.json';

export const guideLocales = ['es', 'en', 'zh'] as const;
export const directoryPath = '/lugares';

type Localized = Record<PlaceLocale, string>;
type Photo = { src: string; credit: string; source: string; license?: string; licenseUrl?: string; additional?: Photo[] };
type NewPlace = {
  area: string;
  group: number;
  map: string;
  sources: string[][];
  names: Localized;
  intro: Localized;
  access: Localized;
  photoTip: Localized;
};

export const westernPlaces: Record<string, NewPlace> = newPlaces;
export const placePhotos: Partial<Record<string, Photo>> = photos;
export const allPlaceSlugs = [...Object.keys(places), ...Object.keys(westernPlaces)];

const culture = {
  es: 'Ministerio de Cultura de El Salvador',
  en: 'El Salvador Ministry of Culture',
  zh: '萨尔瓦多文化部',
};
const istu = {
  es: 'Instituto Salvadoreño de Turismo (ISTU)',
  en: 'Salvadoran Tourism Institute (ISTU)',
  zh: '萨尔瓦多旅游局（ISTU）',
};
const marn = {
  es: 'Ministerio de Medio Ambiente y Recursos Naturales (MARN)',
  en: 'Ministry of Environment and Natural Resources (MARN)',
  zh: '环境与自然资源部（MARN）',
};

const corsatur = {
  es: 'Corporación Salvadoreña de Turismo (CORSATUR)',
  en: 'Salvadoran Tourism Corporation (CORSATUR)',
  zh: '萨尔瓦多旅游发展公司（CORSATUR）',
};

const legacyLocations: Record<PlaceSlug, string> = {
  tazumal: 'Diagonal 5.ª calle oriente, calle al Cuje, Chalchuapa, Santa Ana',
  sihuatehuacan: 'Santa Ana',
  'casa-blanca': 'Km 78, bypass Santa Ana–Chalchuapa',
  atecozol: 'Izalco, Sonsonate',
  'joya-de-ceren': 'Km 35, carretera a San Juan Opico, La Libertad',
  'san-andres': 'Km 35, carretera Panamericana, Ciudad Arce, La Libertad',
  'museo-regional-occidente': 'Avenida Independencia Sur n.º 8, Santa Ana',
  montecristo: 'San José Ingenio, Metapán, Santa Ana',
  'teatro-nacional-santa-ana': '1.ª calle Poniente y avenida Independencia Norte, Santa Ana',
  cihuatan: 'Km 36,5, carretera Troncal del Norte, Aguilares',
  balboa: 'Planes de Renderos, San Salvador',
  apulo: 'Cantón Dolores Apulo, lago de Ilopango',
  amapulapa: 'San Vicente',
  apastepeque: 'Cantón Calderas, Apastepeque, San Vicente',
  muna: 'Avenida La Revolución, colonia San Benito, San Salvador',
  marte: 'Final avenida La Revolución, colonia San Benito, San Salvador',
  ichanmichen: 'Cantón Penitente Abajo, Zacatecoluca, La Paz',
  'los-chorros': 'Km 18, CA-1, cantón El Manguito, Colón',
  'puerta-del-diablo': 'Calle a Mil Cumbres, cantón El Cedro, Panchimalco, San Salvador',
  'walter-thilo-deininger': 'Km 55, carretera del Litoral, cantón Hacienda San Diego, La Libertad',
  'agua-fria': 'Final 6.ª avenida norte, barrio El Calvario, Chalatenango',
  'altos-de-la-cueva': '2.ª avenida norte, San Miguel',
  'saburo-hirao': 'Final calle Los Viveros, colonia Nicaragua, San Salvador',
  'costa-del-sol': 'Cantón San Antonio de Los Blancos, San Luis La Herradura, La Paz',
  'el-boqueron': 'Volcán de San Salvador, La Libertad',
  'el-imposible': 'Sector San Benito, San Francisco Menéndez, Ahuachapán',
  'parque-infantil': 'Alameda Juan Pablo II y 5.ª avenida norte, San Salvador',
  'muelle-turistico-la-libertad': 'Complejo Turístico del Puerto de La Libertad, La Libertad',
  'museo-regional-oriente': '8.ª avenida sur y 15 calle oriente, Centro de Gobierno Departamental, edificio B, San Miguel',
};

const operators: Partial<Record<string, Localized>> = {
  tazumal: culture, 'casa-blanca': culture, 'joya-de-ceren': culture, 'san-andres': culture,
  'museo-regional-occidente': culture, 'museo-regional-oriente': culture,
  'teatro-nacional-santa-ana': culture, cihuatan: culture, muna: culture,
  sihuatehuacan: istu, atecozol: istu, balboa: istu, apulo: istu, amapulapa: istu,
  apastepeque: istu, ichanmichen: istu, 'los-chorros': istu, 'puerta-del-diablo': istu,
  'walter-thilo-deininger': istu, 'agua-fria': istu, 'altos-de-la-cueva': istu,
  'saburo-hirao': istu, 'costa-del-sol': istu, 'parque-infantil': istu,
  montecristo: marn, 'el-imposible': marn, 'barra-santiago': marn,
  'santa-ana-volcan': marn, 'izalco-volcan': marn, 'playa-los-cobanos': marn,
  'el-boqueron': corsatur, 'muelle-turistico-la-libertad': corsatur,
  marte: { es: 'Asociación Museo de Arte de El Salvador', en: 'Museum of Art of El Salvador Association', zh: '萨尔瓦多艺术博物馆协会' },
  'termales-santa-teresa': { es: 'Termales de Santa Teresa', en: 'Santa Teresa Hot Springs', zh: '圣特雷莎温泉' },
};

export function guidePlace(slug: string, locale: PlaceLocale) {
  const photo = placePhotos[slug];
  const operator = operators[slug]?.[locale];
  if (Object.hasOwn(places, slug)) {
    const legacy = places[slug as PlaceSlug];
    return { ...legacy[locale], operator, photo, area: legacyLocations[slug as PlaceSlug], map: legacy.map, sources: legacy.sources };
  }
  if (Object.hasOwn(westernPlaces, slug)) {
    const place = westernPlaces[slug];
    return {
      name: place.names[locale], intro: place.intro[locale], access: place.access[locale],
      photoTip: place.photoTip[locale], area: place.area, group: place.group, operator, photo,
      map: place.map, sources: place.sources,
    };
  }
}
