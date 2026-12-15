export const FALLBACK_POOL_IMAGE = '/images/hero-pool.jpg';
export const FALLBACK_CONCRETE_IMAGE = '/images/hormigon-pool.jpg';

export const POOL_TYPES = [
  {
    id: 'hormigon',
    badge: 'A medida · Para toda la vida',
    title: 'Piscinas de Hormigón Armado',
    subtitle:
      'Diseñamos y construimos tu piscina desde cero adaptada al espacio disponible, al uso de tu familia y al estilo de tu hogar.',
    image: '/images/hormigon-pool.jpg',
    fallbackImage: '/images/hero-pool.jpg',
    highlights: [
      'Diseño 100% personalizado en medidas, formas y profundidades',
      'Estructura de hormigón armado de máxima resistencia',
      'Mayor durabilidad y valorización real de tu propiedad',
      'Playa húmeda, solárium, venecitas, cascadas e iluminación LED',
    ],
    ctaMessage:
      'Hola Piscinas Wilde! Quiero consultar y pedir presupuesto por una piscina de hormigón armado.',
  },
  {
    id: 'fibra',
    badge: 'Rápida instalación · Bajo mantenimiento',
    title: 'Piscinas de Fibra',
    subtitle:
      'La opción más ágil para empezar a disfrutar este verano con modelos modernos, terminación impecable y excelente relación costo-beneficio.',
    image:
      'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=85',
    fallbackImage: '/images/hero-pool.jpg',
    highlights: [
      'Instalación rápida y limpia en pocos días',
      'Superficie lisa, cómoda y antideslizante',
      'Bajo mantenimiento y limpieza sencilla',
      'Variedad de modelos y tamaños con borde atérmico y solárium',
    ],
    ctaMessage:
      'Hola Piscinas Wilde! Quiero consultar modelos y presupuesto por una piscina de fibra.',
  },
];

export const SERVICES = [
  {
    id: 'bombas',
    category: 'Equipamiento',
    title: 'Instalación de bombas y equipos',
    description:
      'Dimensionamiento, colocación y reparación de bombas autocebantes para una circulación eficiente.',
    icon: 'Wrench',
  },
  {
    id: 'filtros',
    category: 'Equipamiento',
    title: 'Instalación y reparación de filtros',
    description:
      'Sistemas de filtrado, cambio de carga filtrante y reparación de válvulas multivía.',
    icon: 'Filter',
  },
  {
    id: 'plomeria',
    category: 'Instalaciones',
    title: 'Plomería y conexiones',
    description:
      'Tendido completo de cañerías, skimmers, retornos, toma de fondo y pruebas hidráulicas.',
    icon: 'Pipette',
  },
  {
    id: 'electricidad',
    category: 'Instalaciones',
    title: 'Instalación eléctrica y tableros',
    description:
      'Tableros con protecciones reglamentarias, timer automático e iluminación LED subacuática.',
    icon: 'Zap',
  },
  {
    id: 'cloracion',
    category: 'Mantenimiento',
    title: 'Cloración y tratamiento de agua',
    description:
      'Sistemas de dosificación, control de pH y soluciones para mantener el agua cristalina.',
    icon: 'Droplets',
  },
  {
    id: 'pintura',
    category: 'Renovación',
    title: 'Pintura de piscinas',
    description:
      'Preparación de superficie, sellado y aplicación de pinturas específicas de alta resistencia.',
    icon: 'PaintRoller',
  },
  {
    id: 'limpieza',
    category: 'Mantenimiento',
    title: 'Limpieza profunda y mantenimiento',
    description:
      'Recuperación de agua verde, limpieza de fondo y paredes, y mantenimiento regular de temporada.',
    icon: 'Sparkles',
  },
  {
    id: 'reparaciones',
    category: 'Renovación',
    title: 'Reparaciones y filtraciones',
    description:
      'Detección y solución definitiva de pérdidas, fisuras, grietas e impermeabilización integral.',
    icon: 'ShieldCheck',
  },
  {
    id: 'revestimientos',
    category: 'Renovación',
    title: 'Revestimientos y terminaciones',
    description:
      'Colocación y recambio de venecitas, bordes atérmicos, soláriums, cascadas y detalles de diseño.',
    icon: 'Layers',
  },
  {
    id: 'asesoramiento',
    category: 'Instalaciones',
    title: 'Asesoramiento personalizado',
    description:
      'Evaluamos tu terreno y te guiamos en cada decisión técnica con presupuesto sin cargo.',
    icon: 'Compass',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Asesoramiento y Excavación',
    description:
      'Evaluamos tu terreno, definimos medidas y diseño a medida, y realizamos la excavación exacta cuidando el entorno.',
  },
  {
    step: '02',
    title: 'Estructura y Cañerías',
    description:
      'Ejecutamos la estructura de hormigón armado (o asiento técnico para fibra), cañerías de filtrado, retornos y tablero eléctrico.',
  },
  {
    step: '03',
    title: 'Impermeabilización y Terminaciones',
    description:
      'Aplicamos revestimientos, pintura o venecitas, borde atérmico, solárium, playa húmeda y detalles de diseño.',
  },
  {
    step: '04',
    title: 'Prueba y Puesta en Marcha',
    description:
      'Ponemos a prueba nuestro trabajo: verificamos estanqueidad sin pérdidas, equipo de filtrado y entregamos lista para disfrutar.',
  },
];

export const DEFAULT_GALLERY = [
  {
    id: 'demo-1',
    title: 'Hormigón con cascada y borde atérmico',
    category: 'Hormigón',
    mediaType: 'image',
    url: '/images/hero-pool.jpg',
    fallbackUrl: '/images/hormigon-pool.jpg',
    location: 'Wilde, Buenos Aires',
    description:
      'Obra completa a medida con revestimiento, cascada integrada y solárium atérmico.',
  },
  {
    id: 'demo-2',
    title: 'Diseño con playa húmeda y venecitas',
    category: 'Hormigón',
    mediaType: 'image',
    url: '/images/hormigon-pool.jpg',
    fallbackUrl: '/images/hero-pool.jpg',
    location: 'Quilmes, Zona Sur',
    description:
      'Hormigón armado con playa húmeda familiar y sistema de filtrado automatizado.',
  },
  {
    id: 'demo-3',
    title: 'Instalación completa de fibra 6×3 m',
    category: 'Fibra',
    mediaType: 'image',
    url: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=85',
    fallbackUrl: '/images/hero-pool.jpg',
    location: 'Avellaneda, Buenos Aires',
    description:
      'Instalación rápida con borde atérmico perimetral, bomba, filtro y puesta a punto.',
  },
  {
    id: 'demo-4',
    title: 'Remodelación integral + luces LED',
    category: 'Remodelación',
    mediaType: 'image',
    url: 'https://images.unsplash.com/photo-1572331165267-854da2b10ccc?auto=format&fit=crop&w=1200&q=85',
    fallbackUrl: '/images/hormigon-pool.jpg',
    location: 'Lanús, Zona Sur',
    description:
      'Impermeabilización, pintura, cascada de acero e iluminación LED nocturna.',
  },
  {
    id: 'demo-5',
    title: 'Solárium húmedo y escalera romana',
    category: 'Hormigón',
    mediaType: 'image',
    url: 'https://images.unsplash.com/photo-1560749003-f4b1e17e2dff?auto=format&fit=crop&w=1200&q=85',
    fallbackUrl: '/images/hero-pool.jpg',
    location: 'Berazategui, Zona Sur',
    description:
      'Piscina familiar con sector bajo para reposeras, skimmers y vereda atérmica.',
  },
  {
    id: 'demo-6',
    title: 'Recuperación total y pintura azul',
    category: 'Mantenimiento',
    mediaType: 'image',
    url: 'https://images.unsplash.com/photo-1562778612-e1e0cda9915c?auto=format&fit=crop&w=1200&q=80',
    fallbackUrl: '/images/hormigon-pool.jpg',
    location: 'Wilde Centro',
    description:
      'Reparación de fisuras, sellado hidráulico, pintura caucho clorado y cambio de carga filtrante.',
  },
  {
    id: 'demo-7',
    title: 'Pileta de fibra con vereda atérmica',
    category: 'Fibra',
    mediaType: 'image',
    url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
    fallbackUrl: '/images/hero-pool.jpg',
    location: 'Bernal, Quilmes',
    description:
      'Colocación llave en mano en jardín familiar con equipo de filtrado automatizado.',
  },
  {
    id: 'demo-8',
    title: 'Iluminación nocturna RGB y cascada',
    category: 'Remodelación',
    mediaType: 'image',
    url: 'https://images.unsplash.com/photo-1519817914152-22d216bb9170?auto=format&fit=crop&w=1200&q=85',
    fallbackUrl: '/images/hormigon-pool.jpg',
    location: 'Avellaneda, Zona Sur',
    description:
      'Instalación eléctrica con tablero reglamentario, reflectores LED y renovación de bordes.',
  },
];

export const FAQS = [
  {
    q: '¿El presupuesto tiene algún costo?',
    a: 'No, el presupuesto es 100% sin cargo. Nos escribís por WhatsApp con las medidas aproximadas o fotos de tu espacio y coordinamos asesoramiento personalizado.',
  },
  {
    q: '¿Qué me conviene más: hormigón armado o fibra?',
    a: 'Depende de tu espacio, presupuesto y tiempos. El hormigón permite diseño 100% libre (playa húmeda, medidas exactas, cascadas) y máxima durabilidad; la fibra se destaca por su instalación rápida y bajo mantenimiento. Te asesoramos sin compromiso para elegir la mejor opción.',
  },
  {
    q: '¿En qué zonas trabajan?',
    a: 'Nuestra base está en Wilde (Avellaneda) y trabajamos en toda Zona Sur — Avellaneda, Quilmes, Lanús, Berazategui — y donde nos llamen dentro de Buenos Aires.',
  },
  {
    q: '¿Reparan piscinas con pérdidas o deterioradas?',
    a: 'Sí. Hacemos detección y reparación de filtraciones, impermeabilización, recambio de revestimientos, pintura, bombas, filtros y remodelación integral para que vuelva a lucir como nueva.',
  },
  {
    q: '¿Incluyen el equipo de filtrado y la instalación eléctrica?',
    a: 'Sí, nos encargamos de la obra completa: cañerías, bombas, filtros, tablero eléctrico reglamentario, iluminación LED y puesta en marcha con prueba de estanqueidad.',
  },
];
