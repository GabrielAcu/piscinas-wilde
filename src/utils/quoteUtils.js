export const STAGE_MEDIA_PRESETS = [
  { label: 'Sin foto / video', url: '', mediaType: 'image' },
  { label: 'Renovación hidráulica', url: '/images/obras/renovacion-hidraulica.jpg', mediaType: 'image' },
  { label: 'Sistema de filtrado', url: '/images/obras/sistema-filtrado.jpg', mediaType: 'image' },
  { label: 'Iluminación LED', url: '/images/obras/iluminacion.jpg', mediaType: 'image' },
  { label: 'Vaso y skimmer', url: '/images/obras/vaso-skimmer.jpg', mediaType: 'image' },
  { label: 'Piscina terminada y llena', url: '/images/obras/etapa-terminada.jpg', mediaType: 'image' },
  { label: 'Obra / Hidráulica (alternativa)', url: '/images/obras/etapa-hidraulica.jpg', mediaType: 'image' },
  { label: 'Sala de máquinas (alternativa)', url: '/images/obras/etapa-filtrado.jpg', mediaType: 'image' },
  { label: 'Iluminación nocturna (alternativa)', url: '/images/obras/etapa-iluminacion.jpg', mediaType: 'image' },
  { label: 'Impermeabilización / Revoque', url: '/images/obras/etapa-impermeabilizacion.jpg', mediaType: 'image' },
  { label: 'Escalera romana y LEDs', url: '/images/obras/obra-pintura-escalera.jpg', mediaType: 'image' },
  { label: 'Video: Piscina La Plata (obra)', url: '/images/piscina-La-Plata-nueva.mp4', mediaType: 'video' },
];

export const QUOTE_TEMPLATES = [
  {
    id: 'renovacion-integral-ejecutiva',
    label: '★ Llave en Mano — Todo Incluido',
    presentationMode: 'executive',
    projectTitle: 'Propuesta LLAVE EN MANO (Todo Incluido) — Renovación integral de piscina (6 × 3 m)',
    intro:
      'MODALIDAD LLAVE EN MANO: nos hacemos cargo de absolutamente todo — materiales, equipos, cañerías, instalación eléctrica, reposición de losetas atérmicas, impermeabilización, pintura y mano de obra especializada. Vos no tenés que ocuparte de comprar ni coordinar nada.\n\nEl objetivo es entregarte una piscina completamente renovada, con un sistema de circulación y filtrado eficiente, instalaciones confiables y terminaciones preparadas para disfrutarla durante muchas temporadas.',
    estimatedTime:
      '12 jornadas de trabajo (sujeto a condiciones de intervención y tiempos técnicos de secado y curado)',
    validDays: 7,
    paymentTerms:
      'BENEFICIO ESPECIAL FIESTAS: Reservando con 10% de seña congelás el precio con bonificación incluida · 40% al inicio de obra · 30% durante el avance · 20% contra finalización y puesta en funcionamiento',
    notes:
      'PROMOCIÓN FIESTAS: $750.000 bonificados + congelamiento total de precio dejando el 10% de seña dentro de la validez del presupuesto.\nModalidad LLAVE EN MANO: contempla absolutamente todos los materiales, equipamiento, mano de obra y gastos previstos para la ejecución integral.\nTrabajamos para que cada proyecto no sea solamente una reparación, sino una mejora real en calidad, funcionamiento y durabilidad.',
    totalOverride: 8953000,
    discount: 750000,
    items: [
      {
        name: 'Renovación del sistema hidráulico',
        detail: [
          'Demolición localizada de los sectores necesarios para acceder a las instalaciones existentes.',
          'Retiro y renovación completa de las cañerías hidráulicas.',
          'Instalación de nuevas conexiones, derivaciones y válvulas de distribución.',
          'Incorporación de nuevos puntos de aspiración, retorno y circulación.',
          'Instalación de skimmer, toma de fondo, toma para barrefondo y retornos de agua.',
          'Instalación de bomba y sistema de filtrado.',
          'Pruebas de funcionamiento y estanqueidad de las nuevas instalaciones.',
        ].join('\n'),
        mediaUrl: '/images/obras/renovacion-hidraulica.jpg',
        mediaType: 'image',
        qty: 1,
        unitPrice: 0,
      },
      {
        name: 'Sistema de iluminación',
        detail: [
          'Instalación de nuevas luminarias LED para piscina.',
          'Incorporación de transformador y conexiones eléctricas correspondientes.',
          'Verificación del funcionamiento del sistema de iluminación.',
        ].join('\n'),
        mediaUrl: '/images/obras/iluminacion.jpg',
        mediaType: 'image',
        qty: 1,
        unitPrice: 0,
      },
      {
        name: 'Reconstrucción y recuperación de superficies',
        detail: [
          'Cierre de zanjas y reconstrucción de los sectores intervenidos.',
          'Reparación y preparación de las superficies interiores.',
          'Corrección de imperfecciones y acondicionamiento del vaso para su tratamiento.',
        ].join('\n'),
        mediaUrl: '/images/obras/vaso-skimmer.jpg',
        mediaType: 'image',
        qty: 1,
        unitPrice: 0,
      },
      {
        name: 'Impermeabilización y terminación',
        detail: [
          'Aplicación de revestimiento impermeabilizante apto para piscinas en toda la superficie interior.',
          'Preparación de las superficies para recibir el acabado final.',
          'Aplicación de pintura especial para piscinas.',
        ].join('\n'),
        mediaUrl: '/images/obras/sistema-filtrado.jpg',
        mediaType: 'image',
        qty: 1,
        unitPrice: 0,
      },
      {
        name: 'Puesta en funcionamiento',
        detail: [
          'Verificación de las conexiones hidráulicas.',
          'Comprobación del funcionamiento de bomba y filtro.',
          'Control de retornos, aspiración y circulación.',
          'Prueba del sistema de iluminación.',
          'Entrega de la piscina con sus instalaciones renovadas y en funcionamiento.',
        ].join('\n'),
        mediaUrl: '/images/obras/etapa-terminada.jpg',
        mediaType: 'image',
        qty: 1,
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'mano-de-obra-ejecutiva',
    label: 'Solo Mano de Obra (Por Etapas)',
    presentationMode: 'executive',
    projectTitle: 'Propuesta SOLO MANO DE OBRA — Renovación integral de piscina (6 × 3 m)',
    intro:
      'MODALIDAD SOLO MANO DE OBRA: ejecutamos todas las etapas hidráulicas, eléctricas, de impermeabilización y pintura con mano de obra especializada y control técnico. Los materiales y equipos son provistos por el cliente según listado técnico que entregamos al confirmar.',
    estimatedTime:
      '12 jornadas de trabajo (sujeto a condiciones de intervención y tiempos técnicos de secado y curado)',
    validDays: 7,
    paymentTerms:
      'BENEFICIO ESPECIAL FIESTAS: Reservando con 10% de seña congelás el precio con bonificación incluida · 40% al inicio de obra · 30% durante el avance · 20% contra finalización y puesta en funcionamiento',
    notes:
      'PROMOCIÓN FIESTAS: $500.000 bonificados + congelamiento total de precio dejando el 10% de seña dentro de la validez del presupuesto.\nModalidad SOLO MANO DE OBRA: contempla exclusivamente mano de obra especializada, dirección de tareas y pruebas técnicas.\nTrabajamos para que cada proyecto no sea solamente una reparación, sino una mejora real en calidad, funcionamiento y durabilidad.',
    totalOverride: 5900000,
    discount: 500000,
    items: [
      {
        name: 'Instalación hidráulica completa',
        detail: [
          'Demolición localizada y zanjeo para el tendido de nuevas cañerías.',
          'Colocación y sellado de skimmer, retornos, toma de fondo y toma de barrefondo.',
          'Armado de colector, montaje de bomba y filtro, y prueba de estanqueidad.',
        ].join('\n'),
        mediaUrl: '/images/obras/etapa-filtrado.jpg',
        mediaType: 'image',
        qty: 1,
        unitPrice: 0,
      },
      {
        name: 'Instalación eléctrica e iluminación LED',
        detail: [
          'Calado y montaje de luminarias LED subacuáticas.',
          'Tendido eléctrico, armado de tablero de comando y verificación completa.',
        ].join('\n'),
        mediaUrl: '/images/obras/etapa-iluminacion.jpg',
        mediaType: 'image',
        qty: 1,
        unitPrice: 0,
      },
      {
        name: 'Recuperación, impermeabilización y pintura',
        detail: [
          'Cierre de zanjas, reconstrucción de sectores intervenidos y recolocación de bordes.',
          'Rasqueteo profundo, acondicionamiento del vaso, impermeabilización y pintura final.',
        ].join('\n'),
        mediaUrl: '/images/obras/etapa-impermeabilizacion.jpg',
        mediaType: 'image',
        qty: 1,
        unitPrice: 0,
      },
      {
        name: 'Puesta en funcionamiento y entrega',
        detail: [
          'Verificación de circulación, filtrado e iluminación.',
          'Entrega de la piscina lista para disfrutar.',
        ].join('\n'),
        mediaUrl: '/images/obras/etapa-terminada.jpg',
        mediaType: 'image',
        qty: 1,
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rehabilitacion-pesada',
    label: 'Rehab. Integral (Skimmer + Tablero + Pintura)',
    projectTitle:
      'Rehabilitación Integral: Cambio de Skimmer, Toma de Fondo, Colector, Tablero Eléctrico y Pintura',
    estimatedTime: '7 a 10 días hábiles (sujeto a clima y excavación)',
    paymentTerms:
      '50% al inicio para acopio y comienzo de obra hidráulica · 30% al finalizar cañerías y tablero · 20% contra entrega y prueba en marcha',
    notes:
      'ETAPA 1 (Obra pesada hidráulica y eléctrica): cambio de skimmer bajo atérmico, excavación y empalme de toma de fondo, colector nuevo de filtrado y tablero reglamentario con disyuntor/timer/12V. ETAPA 2: desagote, limpieza profunda, pintura (2 manos) y puesta en marcha. Alcance sujeto a estado real del caño de toma de fondo al descubrirlo.',
    items: [
      {
        name: 'Cambio de skimmer roto y recolocación de atérmico',
        detail:
          'Retiro de loseta atérmica, descubrimiento de cañería, corte y empalme de skimmer nuevo, sellado hidráulico y recolocación de atérmico',
        qty: 1,
        unitPrice: 380000,
      },
      {
        name: 'Excavación y empalme de cañería de toma de fondo',
        detail:
          'Excavación en sala de máquinas hasta descubrir tramo sano, corte de sector dañado y empalme con accesorios nuevos',
        qty: 1,
        unitPrice: 320000,
      },
      {
        name: 'Reforma integral de colector y sistema de filtrado',
        detail:
          'Eliminación de tramos/abrazaderas oxidadas, llaves de paso esféricas, uniones dobles, reconexión a bomba/filtro y prueba hidráulica',
        qty: 1,
        unitPrice: 340000,
      },
      {
        name: 'Tablero eléctrico nuevo + circuito bomba y luces 12V',
        detail:
          'Gabinete estanco, disyuntor diferencial, térmicas, timer automático, transformador 12V, cableado de bomba y fijación/conexión de luces',
        qty: 1,
        unitPrice: 360000,
      },
      {
        name: 'Vaciado, limpieza profunda y preparación de superficie',
        detail:
          'Desagote completo, extracción de barro/algas, hidrolavado, lavado ácido y preparación de paredes y piso',
        qty: 1,
        unitPrice: 240000,
      },
      {
        name: 'Pintura integral de piscina (2 manos) y puesta a punto',
        detail:
          'Sellado de detalles superficiales, aplicación de 2 manos de pintura para piscina y prueba general de funcionamiento',
        qty: 1,
        unitPrice: 460000,
      },
    ],
  },
  {
    id: 'hormigon-6x3',
    label: 'Hormigón 6×3 m',
    projectTitle: 'Construcción de Piscina de Hormigón Armado 6,00 × 3,00 m',
    estimatedTime: '25 a 35 días hábiles',
    paymentTerms: '50% al inicio de obra · 30% al hormigonado · 20% contra entrega y prueba hidráulica',
    notes:
      'Incluye asesoramiento técnico, prueba de estanqueidad sin pérdidas y garantía estructural. No incluye retiro de tierra fuera de la propiedad ni llenado inicial de agua.',
    items: [
      { name: 'Excavación y nivelación de terreno', detail: 'Replanteo y excavación 6,00 × 3,00 × 1,45 m', qty: 1, unitPrice: 950000 },
      { name: 'Estructura de hormigón armado', detail: 'Doble malla / armadura, hormigón H21 y revoque hidrófugo', qty: 1, unitPrice: 3800000 },
      { name: 'Instalación hidráulica y filtrado', detail: 'Cañerías, skimmer, retornos, toma de fondo, bomba y filtro', qty: 1, unitPrice: 1250000 },
      { name: 'Vereda perimetral atérmica y pintura', detail: 'Losetas atérmicas antideslizantes + 2 manos pintura acrílica/caucho', qty: 1, unitPrice: 1100000 },
    ],
  },
  {
    id: 'fibra-6x3',
    label: 'Fibra 6×3 m',
    projectTitle: 'Instalación Llave en Mano Piscina de Fibra 6,00 × 3,00 m',
    estimatedTime: '5 a 7 días hábiles',
    paymentTerms: '50% para reserva de casco · 40% al ingreso de materiales · 10% al finalizar',
    notes:
      'Incluye nivelación con cama de arena/cemento para napas de Zona Sur, conexión hidráulica completa y puesta en marcha.',
    items: [
      { name: 'Casco de piscina de fibra 6,00 × 3,00 m', detail: 'Color celeste/azul con escalera cómoda incorporada', qty: 1, unitPrice: 2800000 },
      { name: 'Excavación, nivelación y colocación', detail: 'Asiento técnico y relleno perimetral estabilizado', qty: 1, unitPrice: 950000 },
      { name: 'Equipo completo de filtrado y cañerías', detail: 'Bomba autocebante, filtro multivía, skimmer, retornos y tablero', qty: 1, unitPrice: 980000 },
      { name: 'Borde perimetral atérmico', detail: 'Colocación de losetas atérmicas antideslizantes', qty: 1, unitPrice: 750000 },
    ],
  },
  {
    id: 'remodelacion',
    label: 'Remodelación y Pintura',
    projectTitle: 'Renovación Integral, Reparación y Pintura de Piscina',
    estimatedTime: '4 a 7 días hábiles',
    paymentTerms: '50% al comenzar los trabajos · 50% al finalizar y entregar lista para llenar',
    notes:
      'Incluye prueba de cañerías y sellado de fisuras antes de pintar para evitar filtraciones futuras.',
    items: [
      { name: 'Desagote, hidrolavado y preparación', detail: 'Limpieza profunda, ácido y lijado de superficie existente', qty: 1, unitPrice: 240000 },
      { name: 'Reparación de fisuras e impermeabilización', detail: 'Sellado hidráulico de grietas, juntas y bujes', qty: 1, unitPrice: 360000 },
      { name: 'Pintura profesional (2 manos)', detail: 'Pintura especial para piscinas de alta resistencia (material + mano de obra)', qty: 1, unitPrice: 450000 },
      { name: 'Revisión y puesta a punto de bomba/filtro', detail: 'Control de válvula multivía, arena/vidrio filtrante y tablero', qty: 1, unitPrice: 190000 },
    ],
  },
  {
    id: 'servicio-tecnico',
    label: 'Bombas y Filtros',
    projectTitle: 'Instalación / Reparación de Sistema de Filtrado y Tablero',
    estimatedTime: '1 a 2 días hábiles',
    paymentTerms: '50% al confirmar · 50% al finalizar y probar en marcha',
    notes: 'Incluye prueba de presión, purgado y capacitación de uso para el propietario.',
    items: [
      { name: 'Bomba autocebante + filtro multivía', detail: 'Dimensionado según volumen de la piscina', qty: 1, unitPrice: 680000 },
      { name: 'Plomería de sala de máquinas', detail: 'Llaves de paso, uniones dobles y conexiones PVC', qty: 1, unitPrice: 180000 },
      { name: 'Tablero eléctrico con timer y disyuntor', detail: 'Protección térmica, diferencial y programación automática', qty: 1, unitPrice: 220000 },
    ],
  },
];

export function formatMoney(amount, currency = 'ARS') {
  const num = Number(amount) || 0;
  const formatted = new Intl.NumberFormat('es-AR', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(num);
  return currency === 'USD' ? `US$ ${formatted}` : `$ ${formatted}`;
}

export function calcQuoteTotals(items = [], discount = 0, totalOverride = 0) {
  const override = Number(totalOverride) || 0;
  const subtotal =
    override > 0
      ? override
      : items.reduce((sum, item) => {
          const qty = Number(item.qty) || 0;
          const price = Number(item.unitPrice) || 0;
          return sum + qty * price;
        }, 0);
  const disc = Math.max(0, Number(discount) || 0);
  const total = Math.max(0, subtotal - disc);
  return { subtotal, discount: disc, total };
}

export function encodeQuotePayload(quote) {
  const json = JSON.stringify(quote);
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function decodeQuotePayload(token) {
  try {
    const base64 = token.replace(/-/g, '+').replace(/_/g, '/');
    const pad = base64.length % 4 ? '='.repeat(4 - (base64.length % 4)) : '';
    const binary = atob(base64 + pad);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    const json = new TextDecoder().decode(bytes);
    return JSON.parse(json);
  } catch {
    return null;
  }
}

export function normalizeQuoteFromDb(row) {
  const rawItems = Array.isArray(row.items_json) ? row.items_json : [];
  const metaItem = rawItems.find((it) => it && it.__meta === true);
  const cleanItems = rawItems.filter((it) => !it || !it.__meta);
  return {
    id: row.id,
    slug: row.slug,
    quoteNumber: row.quote_number,
    createdAt: row.created_at,
    clientName: row.client_name,
    clientPhone: row.client_phone || '',
    clientLocation: row.client_location || '',
    projectTitle: row.project_title,
    presentationMode: metaItem?.presentationMode || 'itemized',
    intro: metaItem?.intro || '',
    totalOverride: Number(metaItem?.totalOverride) || 0,
    currency: row.currency || 'ARS',
    validDays: row.valid_days || 15,
    estimatedTime: row.estimated_time || '',
    paymentTerms: row.payment_terms || '',
    notes: row.notes || '',
    discount: Number(row.discount) || 0,
    items: cleanItems,
  };
}

export function buildQuoteWhatsAppUrl(quote, shareUrl) {
  const { discount } = calcQuoteTotals(quote.items, quote.discount, quote.totalOverride);
  const lines = [
    `Hola ${quote.clientName || ''}! Te enviamos la propuesta de *Piscinas Wilde* (${quote.quoteNumber}):`,
    `• ${quote.projectTitle}`,
    quote.clientLocation ? `• Zona: ${quote.clientLocation}` : null,
    quote.estimatedTime ? `• Plazo estimado: ${quote.estimatedTime}` : null,
    discount > 0 ? `• *Incluye bonificación especial Fiestas congelando precio con 10% de seña*` : null,
    `• Validez: ${quote.validDays || 15} días`,
    '',
    `Abrí acá para ver las etapas con fotos, el alcance completo y la inversión:`,
    shareUrl,
  ].filter((x) => x !== null);

  const cleanPhone = String(quote.clientPhone || '').replace(/\D/g, '');
  // Si el usuario cargó número argentino sin 549, lo normalizamos de forma segura cuando tenga 10 dígitos (ej 1169764506)
  let targetPhone = '';
  if (cleanPhone.length === 10) {
    targetPhone = `549${cleanPhone}`;
  } else if (cleanPhone.length >= 11) {
    targetPhone = cleanPhone;
  }

  const text = encodeURIComponent(lines.join('\n'));
  return targetPhone ? `https://wa.me/${targetPhone}?text=${text}` : `https://wa.me/?text=${text}`;
}
