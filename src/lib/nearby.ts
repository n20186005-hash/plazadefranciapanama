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
