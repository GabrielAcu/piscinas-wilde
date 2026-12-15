export const QUOTE_TEMPLATES = [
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

export function calcQuoteTotals(items = [], discount = 0) {
  const subtotal = items.reduce((sum, item) => {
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
  return {
    id: row.id,
    slug: row.slug,
    quoteNumber: row.quote_number,
    createdAt: row.created_at,
    clientName: row.client_name,
    clientPhone: row.client_phone || '',
    clientLocation: row.client_location || '',
    projectTitle: row.project_title,
    currency: row.currency || 'ARS',
    validDays: row.valid_days || 15,
    estimatedTime: row.estimated_time || '',
    paymentTerms: row.payment_terms || '',
    notes: row.notes || '',
    discount: Number(row.discount) || 0,
    items: Array.isArray(row.items_json) ? row.items_json : [],
  };
}

export function buildQuoteWhatsAppUrl(quote, shareUrl) {
  const { total } = calcQuoteTotals(quote.items, quote.discount);
  const lines = [
    `Hola ${quote.clientName || ''}! Te enviamos el presupuesto de *Piscinas Wilde* (${quote.quoteNumber}):`,
    `• Proyecto: ${quote.projectTitle}`,
    quote.clientLocation ? `• Zona: ${quote.clientLocation}` : null,
    `• Total estimado: *${formatMoney(total, quote.currency)}*`,
    quote.estimatedTime ? `• Plazo estimado: ${quote.estimatedTime}` : null,
    `• Validez: ${quote.validDays || 15} días`,
    '',
    `Podés ver el detalle completo y descargarlo en PDF acá:`,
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
