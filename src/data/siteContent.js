export const FALLBACK_POOL_IMAGE = '/images/hero-pool.jpg';
export const FALLBACK_CONCRETE_IMAGE = '/images/hormigon-pool.jpg';

export const POOL_TYPES = [
  {
    id: 'hormigon',
    badge: 'A medida · Para toda la vida',
    title: 'Piscinas de Hormigón Armado',
    subtitle:
      'Diseñamos y construimos tu piscina desde cero adaptada al espacio disponible, al uso de tu familia y al estilo de tu hogar.',
    image: '/images/obras/obra-pintura-escalera.jpg',
    fallbackImage: '/images/hormigon-pool.jpg',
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
    image: '/images/hero-pool.jpg',
    fallbackImage: '/images/obras/obra-detalle-retorno.jpg',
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
      'Evaluamos tu proyecto por WhatsApp sin cargo y coordinamos visita técnica según distancia (100% descontable si se realiza el trabajo).',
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
    title: 'Piscina pintada con escalera romana y LEDs',
    category: 'Hormigón',
    mediaType: 'image',
    url: '/images/obras/obra-pintura-escalera.jpg',
    fallbackUrl: '/images/hormigon-pool.jpg',
    location: 'Wilde, Buenos Aires',
    description:
      'Obra real terminada: escalera romana de todo el ancho, skimmer nuevo, bordes atérmicos y luces LED.',
  },
  {
    id: 'demo-2',
    title: 'Sala de máquinas, filtro, llaves y tablero',
    category: 'Mantenimiento',
    mediaType: 'image',
    url: '/images/obras/obra-sala-maquinas.jpg',
    fallbackUrl: '/images/hero-pool.jpg',
    location: 'Avellaneda, Zona Sur',
    description:
      'Instalación prolija de filtro multivía, bomba autocebante, 3 llaves esféricas y tablero eléctrico.',
  },
  {
    id: 'demo-3',
    title: 'Iluminación nocturna LED subacuática',
    category: 'Remodelación',
    mediaType: 'image',
    url: '/images/obras/obra-luces-nocturna.jpg',
    fallbackUrl: '/images/hero-pool.jpg',
    location: 'Quilmes, Zona Sur',
    description:
      'Piscina iluminada de noche con circuito 12V seguro, agua cristalina y bordes renovados.',
  },
  {
    id: 'demo-4',
    title: 'Prueba hidráulica y control sin pérdidas',
    category: 'Hormigón',
    mediaType: 'image',
    url: '/images/obras/obra-prueba-hidraulica-1.jpg',
    fallbackUrl: '/images/hormigon-pool.jpg',
    location: 'Wilde, Buenos Aires',
    description:
      'Verificación de estanqueidad previa a pintura, skimmer empotrado y colocación de losetas atérmicas.',
  },
  {
    id: 'demo-5',
    title: 'Llenado y prueba activa de retornos',
    category: 'Hormigón',
    mediaType: 'image',
    url: '/images/obras/obra-prueba-hidraulica-2.jpg',
    fallbackUrl: '/images/hormigon-pool.jpg',
    location: 'Lanús, Zona Sur',
    description:
      'Control de circulación hidráulica con retornos orientables y borde perimetral nivelado.',
  },
  {
    id: 'demo-6',
    title: 'Terminación de pared, retornos y atérmico',
    category: 'Remodelación',
    mediaType: 'image',
    url: '/images/obras/obra-detalle-retorno.jpg',
    fallbackUrl: '/images/hero-pool.jpg',
    location: 'Berazategui, Zona Sur',
    description:
      'Detalle de pintura impermeable azul, boquillas de retorno y vereda atérmica antideslizante.',
  },
  {
    id: 'demo-7',
    title: 'Piscina con playa húmeda y venecitas',
    category: 'Hormigón',
    mediaType: 'image',
    url: '/images/hormigon-pool.jpg',
    fallbackUrl: '/images/hero-pool.jpg',
    location: 'Quilmes, Zona Sur',
    description:
      'Diseño a medida con playa húmeda para reposeras, revestimiento vítreo y solárium.',
  },
  {
    id: 'demo-8',
    title: 'Piscina llave en mano con cascada y deck',
    category: 'Fibra',
    mediaType: 'image',
    url: '/images/obras/obra-terminada-escalera.jpg',
    fallbackUrl: '/images/hero-pool.jpg',
    location: 'Wilde Centro',
    description:
      'Piscina pintada y lista para disfrutar con escalera interna, barrefondo y borde atérmico.',
  },
];

export const FAQS = [
  {
    q: '¿El presupuesto o la visita técnica tienen costo?',
    a: 'La orientación y presupuesto aproximado por WhatsApp (mandando fotos y medidas) es sin cargo. En cuanto a visitas técnicas a domicilio, en el radio cercano a nuestra base en Wilde son sin cargo y para distancias mayores tienen un viático según zona, 100% descontable si se realiza el trabajo.',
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
