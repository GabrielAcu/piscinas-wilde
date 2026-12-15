import { BRAND } from '../config/brand.js';

export const SITE_URL = (
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SITE_URL) ||
  'https://piscinaswilde.vercel.app'
).replace(/\/+$/, '');

export const ZONA_SUR_CITIES = [
  {
    slug: 'wilde',
    name: 'Wilde',
    partido: 'Avellaneda',
    title: 'Construcción de Piscinas en Wilde | Hormigón, Fibra y Mantenimiento',
    description:
      'Piscinas Wilde: construcción de piscinas de hormigón armado y fibra en Wilde, Avellaneda. Remodelación, reparación de pérdidas, pintura, bombas y filtros. Presupuesto sin cargo.',
    h1: 'Construcción y Remodelación de Piscinas en Wilde',
    intro:
      'Estamos radicados en Wilde, Partido de Avellaneda. Conocemos el suelo, las napas freáticas y las necesidades reales de las casas y PH de la zona para construir piletas duraderas y sin filtraciones.',
    localHighlights: [
      'Visita técnica y presupuesto sin cargo en todo Wilde (Las Flores, Mitre, Fabián Onsari, Don Bosco y alrededores).',
      'Control técnico de napas y drenaje para piletas de hormigón armado y fibra.',
      'Servicio rápido de reparación de pérdidas, pintura, bombas y filtros en el día.',
    ],
    neighborhoods: ['Wilde Centro', 'Villa Mitre', 'Las Flores', 'Wilde Este', 'Don Bosco'],
  },
  {
    slug: 'avellaneda',
    name: 'Avellaneda',
    partido: 'Avellaneda',
    title: 'Piscinas en Avellaneda | Construcción en Hormigón y Fibra — Piscinas Wilde',
    description:
      'Construimos piscinas de hormigón armado y fibra en todo Avellaneda (Wilde, Sarandí, Villa Domínico, Gerli, Piñeyro). Remodelación, bombas y filtros. Presupuesto sin cargo.',
    h1: 'Construcción de Piscinas de Hormigón y Fibra en Avellaneda',
    intro:
      'Ejecutamos proyectos llave en mano en todo el Partido de Avellaneda, adaptados tanto a jardines amplios como a patios y PH con acceso reducido.',
    localHighlights: [
      'Cobertura directa en Sarandí, Villa Domínico, Wilde, Gerli, Crucecita y Avellaneda Centro.',
      'Opciones en hormigón armado a medida para patios cerrados sin necesidad de grúa.',
      'Impermeabilización integral, venecitas, bordes atérmicos y tableros eléctricos reglamentarios.',
    ],
    neighborhoods: ['Wilde', 'Villa Domínico', 'Sarandí', 'Gerli', 'Crucecita', 'Piñeyro'],
  },
  {
    slug: 'quilmes',
    name: 'Quilmes',
    partido: 'Quilmes',
    title: 'Piscinas en Quilmes | Construcción, Fibra y Remodelación — Piscinas Wilde',
    description:
      'Construcción de piscinas de hormigón y fibra en Quilmes, Bernal y Don Bosco. Playa húmeda, cascadas, pintura, reparación de filtraciones y mantenimiento. Presupuesto sin cargo.',
    h1: 'Piscinas de Hormigón, Fibra y Remodelación en Quilmes',
    intro:
      'Trabajamos semanalmente en Quilmes, Bernal, Don Bosco y Ezpeleta realizando piscinas desde cero, ampliaciones de solárium y recuperación completa de piletas deterioradas.',
    localHighlights: [
      'Obras completas en Quilmes Centro, Quilmes Oeste, Bernal, Don Bosco y Ezpeleta.',
      'Diseños con playa húmeda, banco de hidromasaje, cascadas de acero e iluminación LED.',
      'Detección de pérdidas, recambio de carga filtrante, bombas y pintura de temporada.',
    ],
    neighborhoods: ['Quilmes Centro', 'Bernal', 'Don Bosco', 'Quilmes Oeste', 'Ezpeleta'],
  },
  {
    slug: 'lanus',
    name: 'Lanús',
    partido: 'Lanús',
    title: 'Piscinas en Lanús | Construcción a Medida y Reparaciones — Piscinas Wilde',
    description:
      'Construimos y remodelamos piscinas en Lanús Este, Lanús Oeste, Remedios de Escalada y Valentín Alsina. Hormigón armado, fibra, bombas y filtros. Presupuesto sin cargo.',
    h1: 'Construcción y Reparación de Piscinas en Lanús',
    intro:
      'Diseñamos piletas funcionales para aprovechar cada metro cuadrado en casas y terrazas de Lanús, con estructura reforzada y equipos de filtrado de bajo consumo.',
    localHighlights: [
      'Asesoramiento sin cargo en Lanús Este, Lanús Oeste, Remedios de Escalada y Monte Chingolo.',
      'Soluciones a medida para terrenos angostos o fondos con quincho integrado.',
      'Reparación de fisuras, cambio de cañerías, skimmers y puesta a punto general.',
    ],
    neighborhoods: ['Lanús Este', 'Lanús Oeste', 'Remedios de Escalada', 'Monte Chingolo', 'Valentín Alsina'],
  },
  {
    slug: 'berazategui',
    name: 'Berazategui',
    partido: 'Berazategui',
    title: 'Piscinas en Berazategui | Hormigón Armado y Fibra — Piscinas Wilde',
    description:
      'Construcción de piscinas de hormigón y fibra en Berazategui, Ranelagh, Hudson y Plátanos. Obras llave en mano, solárium atérmico, bombas y mantenimiento. Presupuesto sin cargo.',
    h1: 'Piscinas a Medida en Berazategui, Ranelagh y Hudson',
    intro:
      'Acompañamos proyectos familiares y barrios cerrados en todo Berazategui con construcción tradicional en hormigón armado o instalación rápida de piletas de fibra.',
    localHighlights: [
      'Atención en Berazategui Centro, Ranelagh, Sourigues, Plátanos y Hudson.',
      'Construcción tradicional de gran formato, desborde infinito y playa húmeda.',
      'Equipamiento completo: bombas, filtros, cloración, iluminación y solárium atérmico.',
    ],
    neighborhoods: ['Berazategui Centro', 'Ranelagh', 'Hudson', 'Plátanos', 'Sourigues'],
  },
];

export const SEO_ROUTES = [
  {
    path: '/',
    title: 'Piscinas Wilde | Construcción de Piscinas en Wilde y Zona Sur',
    description:
      'Construcción de piscinas de hormigón armado y fibra en Wilde, Avellaneda, Quilmes, Lanús y Zona Sur. Remodelación, pintura, reparación de pérdidas, bombas y filtros. Presupuesto sin cargo.',
    keywords:
      'piscinas wilde, piletas en wilde, construccion de piscinas zona sur, piscinas de hormigon avellaneda, piscinas de fibra quilmes, reparacion de piletas zona sur',
    h1: 'Tu lugar de verano, todo el año.',
    priority: '1.0',
    changefreq: 'weekly',
  },
  {
    path: '/piscinas-hormigon',
    title: 'Piscinas de Hormigón Armado en Wilde y Zona Sur | Piscinas Wilde',
    description:
      'Construcción de piscinas de hormigón armado a medida en Wilde, Avellaneda, Quilmes y Zona Sur. Playa húmeda, venecitas, cascadas, borde atérmico e iluminación LED. Presupuesto sin cargo.',
    keywords:
      'piscinas de hormigon wilde, construccion piletas de hormigon zona sur, piletas de material avellaneda, piscina con playa humeda quilmes',
    h1: 'Piscinas de Hormigón Armado a Medida',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/piscinas-fibra',
    title: 'Piscinas de Fibra en Wilde y Zona Sur | Instalación Rápida — Piscinas Wilde',
    description:
      'Venta e instalación llave en mano de piscinas de fibra en Wilde y Zona Sur. Superficie lisa, bajo mantenimiento, borde atérmico, bomba y filtro incluidos. Presupuesto sin cargo.',
    keywords:
      'piscinas de fibra wilde, piletas de fibra zona sur, instalacion piletas fibra de vidrio avellaneda, piletas de fibra quilmes',
    h1: 'Piscinas de Fibra Llave en Mano',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/servicios',
    title: 'Servicios para Piscinas en Zona Sur | Bombas, Filtros, Pintura y Reparación',
    description:
      'Reparación de filtraciones, pintura de piscinas, instalación de bombas y filtros, plomería, tableros eléctricos, revestimientos y mantenimiento en Wilde y Zona Sur.',
    keywords:
      'reparacion de piscinas wilde, pintura de piletas zona sur, instalacion bombas y filtros piscinas, mantenimiento de piscinas avellaneda, arreglos de perdidas pileta',
    h1: 'Servicios de Remodelación, Equipamiento y Mantenimiento',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/obras',
    title: 'Obras Realizadas | Fotos y Videos de Piscinas en Wilde y Zona Sur',
    description:
      'Mirá fotos y videos reales de piscinas de hormigón, fibra y remodelaciones terminadas por Piscinas Wilde en Avellaneda, Quilmes, Lanús y Zona Sur.',
    keywords:
      'fotos piscinas wilde, obras piscinas zona sur, piletas terminadas avellaneda, antes y despues remodelacion piscina',
    h1: 'Obras Realizadas en Wilde y Zona Sur',
    priority: '0.8',
    changefreq: 'weekly',
  },
  {
    path: '/zonas',
    title: 'Zonas de Cobertura en Zona Sur | Piscinas Wilde — Buenos Aires',
    description:
      'Construimos y reparamos piscinas en Wilde, Avellaneda, Quilmes, Lanús, Berazategui y toda Zona Sur del GBA. Asesoramiento a domicilio y presupuesto sin cargo.',
    keywords:
      'piscinas zona sur gba, construccion piletas avellaneda quilmes lanus berazategui, piscinas wilde cobertura',
    h1: 'Cobertura en Wilde y Toda Zona Sur',
    priority: '0.8',
    changefreq: 'monthly',
  },
  ...ZONA_SUR_CITIES.map((city) => ({
    path: `/zonas/${city.slug}`,
    title: city.title,
    description: city.description,
    keywords: `piscinas ${city.name.toLowerCase()}, piletas en ${city.name.toLowerCase()}, construccion de piscinas ${city.name.toLowerCase()}, mantenimiento piscinas ${city.name.toLowerCase()}`,
    h1: city.h1,
    priority: '0.85',
    changefreq: 'monthly',
  })),
  {
    path: '/contacto',
    title: 'Presupuesto Sin Cargo y Contacto | Piscinas Wilde — 11 6976-4506',
    description:
      'Pedí tu presupuesto sin cargo por WhatsApp (11 6976-4506) o email. Construcción, remodelación y mantenimiento de piscinas en Wilde y Zona Sur.',
    keywords:
      'presupuesto piscina wilde, telefono piscinas wilde, contacto construccion piletas zona sur',
    h1: 'Pedí tu Presupuesto Sin Cargo',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/presupuesto',
    title: 'Presupuesto Oficial | Piscinas Wilde',
    description: 'Presupuesto personalizado de Piscinas Wilde.',
    keywords: '',
    h1: 'Presupuesto Oficial',
    noindex: true,
    priority: '0.1',
    changefreq: 'yearly',
  },
  {
    path: '/admin',
    title: 'Panel de Obras | Piscinas Wilde',
    description: 'Administración interna de fotos y videos de Piscinas Wilde.',
    keywords: '',
    h1: 'Panel de Obras',
    noindex: true,
    priority: '0.1',
    changefreq: 'yearly',
  },
];

export const REDIRECT_RULES = [
  { source: '/home', destination: '/' },
  { source: '/inicio', destination: '/' },
  { source: '/index.html', destination: '/' },
  { source: '/piscinas', destination: '/piscinas-hormigon' },
  { source: '/piletas', destination: '/piscinas-hormigon' },
  { source: '/hormigon', destination: '/piscinas-hormigon' },
  { source: '/piletas-de-hormigon', destination: '/piscinas-hormigon' },
  { source: '/fibra', destination: '/piscinas-fibra' },
  { source: '/piletas-de-fibra', destination: '/piscinas-fibra' },
  { source: '/servicios.html', destination: '/servicios' },
  { source: '/remodelacion', destination: '/servicios' },
  { source: '/reparaciones', destination: '/servicios' },
  { source: '/mantenimiento', destination: '/servicios' },
  { source: '/galeria', destination: '/obras' },
  { source: '/trabajos', destination: '/obras' },
  { source: '/trabajos.html', destination: '/obras' },
  { source: '/proyectos', destination: '/obras' },
  { source: '/presupuestar', destination: '/contacto' },
  { source: '/contacto.html', destination: '/contacto' },
  { source: '/zona-sur', destination: '/zonas' },
  { source: '/wilde', destination: '/zonas/wilde' },
  { source: '/avellaneda', destination: '/zonas/avellaneda' },
  { source: '/quilmes', destination: '/zonas/quilmes' },
  { source: '/lanus', destination: '/zonas/lanus' },
  { source: '/berazategui', destination: '/zonas/berazategui' },
];

export function buildLocalBusinessSchema(siteUrl = SITE_URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    '@id': `${siteUrl}/#business`,
    name: BRAND.name,
    alternateName: 'Piscinas Wilde PW',
    description:
      'Construcción de piscinas de hormigón armado y fibra, remodelación integral, pintura, instalación de bombas y filtros, y mantenimiento en Wilde y Zona Sur.',
    url: siteUrl,
    telephone: '+54 9 11 6976-4506',
    email: BRAND.email,
    image: `${siteUrl}/images/hero-pool.jpg`,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Wilde',
      addressRegion: 'Buenos Aires',
      addressCountry: 'AR',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: -34.7036,
      longitude: -58.3168,
    },
    areaServed: [
      { '@type': 'City', name: 'Wilde' },
      { '@type': 'City', name: 'Avellaneda' },
      { '@type': 'City', name: 'Quilmes' },
      { '@type': 'City', name: 'Lanús' },
      { '@type': 'City', name: 'Berazategui' },
      { '@type': 'Place', name: 'Zona Sur GBA' },
    ],
    sameAs: [BRAND.social.instagram, BRAND.social.facebook, BRAND.social.tiktok],
  };
}
