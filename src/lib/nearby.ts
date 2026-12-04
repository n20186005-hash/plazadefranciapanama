import { BASE_URL } from './site';
import data from './nearbyPlaces.json';
import type { Locale } from './topics';

export const places = data;
export const nearbyLocales: Locale[] = ['es', 'en', 'zh'];

export const nearbyLabels = {
  es: { nearby: 'Lugares cerca de Plaza de Francia', intro: 'Empieza en las calles de San Felipe y sigue por la bahía hacia Ancón y Amador, con paradas para conocer la historia de la ciudad y del canal.', info: 'Información práctica', address: 'Ubicación', visit: 'Acceso y horarios', transport: 'Cómo llegar', map: 'Abrir en Google Maps', reviews: 'Reseñas y puntuación en Google Maps', route: 'Recorrido recomendado', photo: 'Dónde hacer fotos', faq: 'Preguntas frecuentes', management: 'Administración', plan: 'Prepara tu visita', source: 'Ver información de visita', open: 'Consultar ficha del lugar', district: 'Zona', cost: 'Entrada', image: 'Foto del lugar' },
  en: { nearby: 'Places near Plaza de Francia', intro: 'Start in the streets of San Felipe and follow the bay toward Ancón and Amador, with stops that tell the story of the city and canal.', info: 'Practical information', address: 'Location', visit: 'Access and hours', transport: 'Getting there', map: 'Open in Google Maps', reviews: 'Google Maps ratings and reviews', route: 'Suggested route', photo: 'Photo spot', faq: 'Frequently asked questions', management: 'Site management', plan: 'Plan your visit', source: 'Check visitor information', open: 'Open the place listing', district: 'Area', cost: 'Admission', image: 'Photo of the site' },
  zh: { nearby: '法国广场周边景点', intro: '从圣费利佩的老街出发，沿海湾走向安孔和阿马多尔，顺路了解巴拿马城与运河的历史。', info: '基础信息', address: '位置', visit: '参观方式与开放时间', transport: '交通方式', map: '在 Google 地图打开', reviews: 'Google 地图评分与游客评价', route: '建议游览路线', photo: '拍照机位', faq: '常见问题', management: '管理主体', plan: '游览建议', source: '查看参观信息', open: '打开景点资料', district: '片区', cost: '门票', image: '景点实景' },
} as const;

export function mapFor(place: string, address?: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([place, address, 'Ciudad de Panamá, Panamá'].filter(Boolean).join(', '))}`;
}

export function nearbyAlternates(locale: Locale, suffix = '') {
  const path = `/nearby${suffix}`;
  return {
    canonical: `${BASE_URL}/${locale}${path}`,
    languages: Object.fromEntries([...nearbyLocales.map((lang) => [lang, `${BASE_URL}/${lang}${path}`]), ['x-default', `${BASE_URL}/es${path}`]]),
  };
}


export const visitLabels = {
  es: { about: 'Sobre', highlights: 'Qué observar y cómo recorrerlo', manager: 'Gestión y conservación', map: 'Buscar {name} en Google Maps', home: 'Explora los alrededores' },
  en: { about: 'About', highlights: 'What to look for and how to explore', manager: 'Management and conservation', map: 'Find {name} on Google Maps', home: 'Explore nearby' },
  zh: { about: '关于', highlights: '游览看点与走法', manager: '管理与维护', map: '在 Google 地图查找{name}', home: '周边游览' },
} as const;

export const guideLabels = {
  es: {
    intro: 'Explora el lugar', features: 'Qué distingue esta parada', hours: 'Horario de visita',
    admission: 'Entradas y precios', notices: 'Antes de ir', stay: 'Dónde alojarse',
    directions: 'Dirección y mapa', rate: 'Valoración de visitantes', scoreSource: 'Google Maps vía Wanderlog, consulta del',
    readReviews: 'Leer reseñas del lugar en Google Maps', localName: 'Nombre local', city: 'Ciudad',
    staySource: 'Zonas para alojarse en Ciudad de Panamá',
    lodging: {
      historic: 'Elige San Felipe o el Casco Antiguo si quieres llegar a pie. Si llevas equipaje o te mueves en coche, pregunta por el punto de descenso y el aparcamiento antes de reservar.',
      waterfront: 'Avenida Balboa y Bella Vista sirven de base para entrar al paseo costero a pie. Prioriza un alojamiento cerca de un cruce peatonal sobre una habitación con vista al mar si vas a salir caminando cada mañana.',
      canal: 'Para combinar el canal y el centro histórico, busca alojamiento en el Casco Antiguo o Avenida Balboa y reserva el traslado de ida y vuelta. Si sales temprano, confirma el punto de recogida con tu alojamiento.',
      central: 'El Cangrejo o Bella Vista funcionan como base urbana. Elige un alojamiento con acceso sencillo al Metro si vas al centro; coordina un traslado directo si tu destino del día queda fuera de la línea.',
    },
  },
  en: {
    intro: 'Explore the site', features: 'What makes this stop distinctive', hours: 'Visiting hours',
    admission: 'Tickets and prices', notices: 'Before you go', stay: 'Where to stay',
    directions: 'Address and map', rate: 'Visitor rating', scoreSource: 'Google Maps via Wanderlog, accessed',
    readReviews: 'Read reviews for this place on Google Maps', localName: 'Local name', city: 'City',
    staySource: 'Where to stay in Panama City',
    lodging: {
      historic: 'Choose San Felipe or elsewhere in Casco Antiguo if you want to arrive on foot. If you are bringing luggage or driving, ask about drop-off and parking before booking.',
      waterfront: 'Avenida Balboa and Bella Vista are convenient bases for walking onto the waterfront. If you plan to set out on foot each morning, put a nearby pedestrian crossing ahead of a sea-view room.',
      canal: 'To combine the canal and old quarter, stay in Casco Antiguo or along Avenida Balboa and plan a round trip by road. For an early start, confirm the pickup point with your accommodation.',
      central: 'El Cangrejo and Bella Vista make practical city bases. Choose easy Metro access for a city-centre itinerary and arrange a direct ride for stops away from the line.',
    },
  },
  zh: {
    intro: '探索景点', features: '这一站的特色', hours: '开放时间',
    admission: '门票价格', notices: '游览须知', stay: '住宿建议',
    directions: '交通指南与地图', rate: '游客评分', scoreSource: 'Google 地图评分，由 Wanderlog 转载，查阅于',
    readReviews: '在 Google 地图查看该景点的游客评价', localName: '当地名称', city: '城市',
    staySource: '巴拿马城住宿区域指南',
    lodging: {
      historic: '想步行到景点，可住圣费利佩或老城其他街区。拖行李或自驾时，订房前先问清车辆下客点及停车安排。',
      waterfront: '住巴尔博亚大道或贝拉维斯塔，便于走到滨海步道。每天要步行出门时，离人行横道近，比选海景房更实用。',
      canal: '想把运河与老城排进同一次行程，可住老城或巴尔博亚大道，再安排往返车辆。早出发时，提前向住宿处确认上车点。',
      central: '埃尔坎格雷霍区（El Cangrejo）或贝拉维斯塔适合当作市区住宿点。主要逛市中心就选近地铁的住宿，离地铁较远的景点另安排直达车辆。',
    },
  },
} as const;

export const accommodationGuide = 'https://www.tourismpanama.com/places-to-visit/panama-city/places-to-stay/';
