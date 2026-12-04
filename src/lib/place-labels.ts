export const placeLabels = {
  es: {
    back: 'Volver a Cerro Verde', directory: 'Guía de lugares cerca de Cerro Verde',
    groups: ['Volcanes y lago de Coatepeque', 'Santa Ana y Chalchuapa', 'Ruta de las Flores y Ahuachapán', 'Izalco y Sonsonate', 'Costa occidental y norte de Santa Ana', 'Más destinos en El Salvador'],
    explore: 'Qué descubrir', plan: 'Planifica la visita', access: 'Cómo llegar', tip: 'Consejos para la visita',
    map: 'Ver mapa del lugar', information: 'Información básica', operator: 'Administración', area: 'Ubicación',
    sources: 'Enlaces para la visita', other: 'Otra visita en la región', language: 'Idioma',
    reviews: 'Opiniones de visitantes', googleReviews: 'Consulta valoraciones y fotos recientes en Google Maps',
    photoTip: 'Dónde tomar fotos',
    indexIntro: 'Elige una parada después de Cerro Verde: cráteres y lagunas, centros históricos, pueblos cafeteros o la costa occidental.',
  },
  en: {
    back: 'Back to Cerro Verde', directory: 'Places to visit near Cerro Verde',
    groups: ['Volcanoes and Lake Coatepeque', 'Santa Ana and Chalchuapa', 'Flower Route and Ahuachapán', 'Izalco and Sonsonate', 'Western coast and northern Santa Ana', 'More destinations in El Salvador'],
    explore: 'What to discover', plan: 'Plan your visit', access: 'Getting there', tip: 'Visitor tips',
    map: 'View place map', information: 'Visitor information', operator: 'Managed by', area: 'Location',
    sources: 'Visitor links', other: 'Another regional visit', language: 'Language',
    reviews: 'Visitor reviews', googleReviews: 'Read ratings and browse recent photos on Google Maps',
    photoTip: 'Where to take photos',
    indexIntro: 'Choose a stop after Cerro Verde: craters and lagoons, historic towns, coffee country or the western coast.',
  },
  zh: {
    back: '返回绿山指南', directory: '绿山周边景点指南',
    groups: ['火山与科阿特佩克湖', '圣安娜与查尔丘阿帕', '花之路与阿瓦查潘', '伊萨尔科与松索纳特', '西部海岸与圣安娜北部', '萨尔瓦多更多景点'],
    explore: '探索亮点', plan: '规划行程', access: '如何前往', tip: '参观建议',
    map: '查看此地点地图', information: '基础信息', operator: '管理主体', area: '位置',
    sources: '游览链接', other: '附近另一处目的地', language: '语言',
    reviews: '游客评价', googleReviews: '在 Google 地图查看评分及游客近期照片',
    photoTip: '拍照机位',
    indexIntro: '逛完绿山，可以继续探访火山口湖、历史城镇、咖啡山乡，或沿萨尔瓦多西部海岸走一段。',
  },
} as const;

type VisitAdvice = {
  question: string;
  answer: string;
  carry: string;
  stay: string;
};

export const regionalAdvice: Record<keyof typeof placeLabels, VisitAdvice[]> = {
  es: [
    {
      question: '¿Puedo combinar el parque, un volcán y el lago?',
      answer: 'Elige un ascenso principal y organiza la jornada según la salida guiada. Si bajas temprano, deja el mirador del lago para la tarde; para visitar la ribera, reserva otro tramo de viaje.',
      carry: 'Lleva agua, calzado con agarre y una capa para el viento. Guarda el punto de recogida antes de entrar en la zona de montaña.',
      stay: 'Santa Ana facilita combinar una mañana de montaña con una tarde en el centro histórico.',
    },
    {
      question: '¿Qué puedo combinar en la misma visita?',
      answer: 'Agrupa los edificios del Parque Libertad a pie. Para hacer arqueología en Chalchuapa, cambia de localidad y deja tiempo para visitar Tazumal y Casa Blanca por separado.',
      carry: 'Para un paseo de arquitectura, lleva agua y calzado cómodo. Si visitas un templo, deja prioridad a los actos religiosos.',
      stay: 'Alojarte en el centro de Santa Ana facilita el paseo a pie. Para enlazar con Chalchuapa, busca primero el transporte de regreso.',
    },
    {
      question: '¿Cuánto cabe en una jornada por la Ruta de las Flores?',
      answer: 'Escoge dos pueblos vecinos o un pueblo y una salida de naturaleza. Deja margen para la carretera de montaña y conserva tiempo de luz para la vuelta desde las lagunas o cascadas.',
      carry: 'Lleva una capa ligera y algo de efectivo para paradas pequeñas. Para salidas fuera del casco urbano, guarda el acceso y acuerda antes la recogida.',
      stay: 'Apaneca y Ataco resultan prácticos para repartir las paradas entre dos días, especialmente si una jornada incluye una laguna o aguas termales.',
    },
    {
      question: '¿Se puede combinar Izalco y Sonsonate?',
      answer: 'Sí. Recorre a pie el centro de cada localidad y reserva un traslado entre ellas. Si el museo es tu prioridad, ordena primero la jornada alrededor de su apertura.',
      carry: 'Guarda por separado el templo, la plaza o el museo que quieras visitar. En los centros históricos, deja el vehículo en un punto permitido y completa el paseo a pie.',
      stay: 'Sonsonate es una base práctica si quieres dedicar un día al patrimonio del centro y otro a la costa.',
    },
    {
      question: '¿Conviene combinar la costa con el norte de Santa Ana?',
      answer: 'Organiza la costa de Sonsonate y Ahuachapán en una salida propia. Para Güija o Metapán, planifica otra excursión desde Santa Ana y guarda por separado el punto de llegada.',
      carry: 'Para el litoral, comprueba el acceso antes de salir; para Güija, elige un punto de orilla concreto. Lleva agua y descarga el mapa para el último tramo.',
      stay: 'Escoge alojamiento cerca de tu primera parada. Acajutla sirve para el litoral de Sonsonate; Metapán facilita una salida a Güija.',
    },
  ],
  en: [
    {
      question: 'Can I combine the park, a volcano and the lake?',
      answer: 'Pick one main hike and plan the day around the guided departure. If you get down early, save the lake viewpoint for the afternoon. Allow a separate drive for a stop at the shore.',
      carry: 'Bring water, grippy footwear and a wind layer. Save the pickup point before entering the mountain area.',
      stay: 'Santa Ana makes it easy to combine a morning in the mountains with an afternoon in the historic center.',
    },
    {
      question: 'What can I combine on the same visit?',
      answer: 'Group the buildings around Parque Libertad into a walk. For archaeology in Chalchuapa, travel to the other town and leave time for separate visits to Tazumal and Casa Blanca.',
      carry: 'Bring water and comfortable shoes for an architecture walk. If you visit a church, give services priority.',
      stay: 'Staying in central Santa Ana makes the historic center easy to explore on foot. Check your return transport if you add Chalchuapa.',
    },
    {
      question: 'How much can I fit into a day on the Flower Route?',
      answer: 'Choose two neighboring towns, or one town and a nature outing. Allow time on the mountain road and leave daylight for the trip back from a lagoon or waterfall.',
      carry: 'Bring a light layer and some cash for smaller stops. When leaving town for a nature outing, save the entrance and arrange pickup ahead of time.',
      stay: 'Apaneca and Ataco make practical bases for splitting the route across two days, particularly if one day includes a lagoon or hot springs.',
    },
    {
      question: 'Can I visit Izalco and Sonsonate on the same day?',
      answer: 'Yes. Walk around the center of each town and allow time to travel between them. If the museum is your priority, arrange the rest of the day around its opening hours.',
      carry: 'Save the specific church, square or museum as its own pin. Park in a permitted space and finish the walk on foot.',
      stay: 'Sonsonate is a practical base for spending one day on the city’s heritage and another on the coast.',
    },
    {
      question: 'Can I combine the coast with northern Santa Ana?',
      answer: 'Give the Sonsonate and Ahuachapán coast a trip of its own. For Güija or Metapán, plan a separate outing from Santa Ana and save the exact arrival point.',
      carry: 'Check beach access before leaving and choose a specific shore stop for Güija. Bring water and download the map for the final stretch.',
      stay: 'Stay near your first stop. Acajutla works for the Sonsonate coast, while Metapán is convenient for Güija.',
    },
  ],
  zh: [
    {
      question: '绿山、登火山和湖边能排在一天吗？',
      answer: '选一条主登山路线，围绕导览出发时间排一天。如果下山早，下午可留给湖区观景台；想去湖岸，再留出一段车程。',
      carry: '带水、防滑鞋和防风外套，进山前保存返程上车点。',
      stay: '住在圣安娜，上午可以上山，下午还能逛老城。',
    },
    {
      question: '哪些景点可以同一天顺路游览？',
      answer: '自由公园周围的建筑适合步行串联。想看考古遗址，再到查尔丘阿帕，分别给塔苏马尔和卡萨布兰卡留时间。',
      carry: '逛建筑时带水、穿适合走路的鞋。入内看教堂时，把礼拜活动放在优先位置。',
      stay: '住在圣安娜市中心方便步行逛老城。若要加上查尔丘阿帕，先查好返程交通。',
    },
    {
      question: '花之路一天适合安排几站？',
      answer: '选两个相邻小镇，或一个小镇搭配一处自然景点。给山路多留些时间，从湖边或瀑布返程时尽量还有日光。',
      carry: '带薄外套和少量现金。要离开镇中心去自然景点的话，提前保存入口并约好返程接送。',
      stay: '阿帕内卡和阿塔科适合做两日游的住宿点，尤其是想留一天去湖边或泡温泉时。',
    },
    {
      question: '伊萨尔科和松索纳特可以同日游览吗？',
      answer: '可以分别步行逛两座城镇的中心，为城镇之间的接驳留时间。如果首选铁路博物馆，先按它的开放时段安排当天行程。',
      carry: '把要看的教堂、广场或博物馆单独存到地图。车停在允许的位置，再步行逛老城。',
      stay: '住在松索纳特，可以一天看城内历史建筑，另一天去海岸。',
    },
    {
      question: '西海岸和圣安娜北部适合一路玩过去吗？',
      answer: '给松索纳特和阿瓦查潘沿岸留一次专程。圭哈湖或梅塔潘适合从圣安娜另排一天，并单独保存具体到达点。',
      carry: '去海边前先查海滩入口，去圭哈湖则选定一处湖岸入口。带水，并下载最后一段的离线地图。',
      stay: '靠近次日第一站住最方便。去松索纳特沿岸可住阿卡胡特拉，去圭哈湖可住梅塔潘。',
    },
  ],
};
