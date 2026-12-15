import { useMemo, useState } from 'react';
import { Check, Droplets, MessageCircle, Ruler, Sparkles, Timer } from 'lucide-react';
import { getWhatsAppUrl } from '../config/brand';

const PROJECT_TYPES = [
  {
    id: 'hormigon',
    label: 'Hormigón Armado',
    tag: 'A medida',
    duration: '3 a 5 semanas',
    depth: 1.45,
  },
  {
    id: 'fibra',
    label: 'Pileta de Fibra',
    tag: 'Instalación rápida',
    duration: '5 a 7 días',
    depth: 1.4,
  },
  {
    id: 'renovacion',
    label: 'Renovar / Reparar',
    tag: 'Puesta a punto',
    duration: '3 a 10 días',
    depth: 1.4,
  },
];

const SIZES = [
  { id: '4x2.5', label: '4 × 2,5 m', sub: 'Patio / PH', length: 4.0, width: 2.5 },
  { id: '6x3', label: '6 × 3 m', sub: 'Familiar', length: 6.0, width: 3.0 },
  { id: '7x3.5', label: '7 × 3,5 m', sub: 'Con solárium', length: 7.0, width: 3.5 },
  { id: '8x4', label: '8 × 4 m', sub: 'Gran formato', length: 8.0, width: 4.0 },
];

const EXTRAS = [
  { id: 'playa', label: 'Playa húmeda' },
  { id: 'atermico', label: 'Borde atérmico' },
  { id: 'led', label: 'Luces LED' },
  { id: 'cascada', label: 'Cascada' },
  { id: 'clima', label: 'Climatización' },
];

export function PoolBuilderSection() {
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [size, setSize] = useState(SIZES[1]);
  const [extras, setExtras] = useState(['atermico', 'led']);

  const toggleExtra = (id) => {
    setExtras((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const metrics = useMemo(() => {
    const area = size.length * size.width;
    const liters = Math.round(area * projectType.depth * 1000);
    return {
      area: area.toFixed(1).replace('.', ','),
      liters: liters.toLocaleString('es-AR'),
    };
  }, [size, projectType]);

  // Escala proporcional dentro del viewBox (320 x 190)
  const blueprint = useMemo(() => {
    const scale = 24;
    const w = Math.round(size.length * scale);
    const h = Math.round(size.width * scale);
    const x = Math.round((320 - w) / 2);
    const y = Math.round((190 - h) / 2);
    return { w, h, x, y };
  }, [size]);

  const hasPlaya = extras.includes('playa');
  const hasAtermico = extras.includes('atermico');
  const hasLed = extras.includes('led');
  const hasCascada = extras.includes('cascada');

  const selectedExtrasLabels = EXTRAS.filter((e) => extras.includes(e.id)).map((e) => e.label);

  const whatsappMessage = [
    'Hola Piscinas Wilde! Armé mi idea en la web y quiero presupuesto sin cargo:',
    `• Proyecto: ${projectType.label}`,
    `• Medidas aprox.: ${size.label} (${metrics.area} m² / ~${metrics.liters} L)`,
    selectedExtrasLabels.length > 0
      ? `• Extras elegidos: ${selectedExtrasLabels.join(', ')}`
      : null,
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <section id="armar-pileta" className="bg-brand-sand py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-ocean">
            <Sparkles className="h-3.5 w-3.5" />
            Simulador interactivo
          </span>
          <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
            Armá tu pileta en 30 segundos
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Tocá las opciones, mirá cómo queda en tu patio y envianos el diseño directo por WhatsApp.
          </p>
        </div>

        <div className="mt-8 grid gap-6 rounded-3xl border border-slate-200 bg-white p-4 shadow-water sm:p-8 lg:grid-cols-12 lg:items-center">
          {/* Controles táctiles */}
          <div className="space-y-6 lg:col-span-6">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                1. ¿Qué necesitás?
              </div>
              <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {PROJECT_TYPES.map((type) => {
                  const active = projectType.id === type.id;
                  return (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setProjectType(type)}
                      className={`rounded-2xl border px-3.5 py-3 text-left transition-all ${
                        active
                          ? 'border-brand-ocean bg-brand-navy text-white shadow-md'
                          : 'border-slate-200 bg-slate-50 text-brand-navy hover:border-sky-300'
                      }`}
                    >
                      <div className="text-xs font-extrabold">{type.label}</div>
                      <div
                        className={`mt-0.5 text-[11px] ${
                          active ? 'text-sky-200' : 'text-slate-500'
                        }`}
                      >
                        {type.tag}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                2. ¿Qué tamaño entra en tu patio?
              </div>
              <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {SIZES.map((s) => {
                  const active = size.id === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSize(s)}
                      className={`rounded-2xl border px-3 py-2.5 text-center transition-all ${
                        active
                          ? 'border-brand-ocean bg-sky-50 text-brand-navy ring-2 ring-brand-ocean/30'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-sky-300'
                      }`}
                    >
                      <div className="font-display text-sm font-extrabold">{s.label}</div>
                      <div className="text-[11px] text-slate-500">{s.sub}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                3. Sumale detalles (tocá para activar)
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {EXTRAS.map((extra) => {
                  const active = extras.includes(extra.id);
                  return (
                    <button
                      key={extra.id}
                      type="button"
                      onClick={() => toggleExtra(extra.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold transition-all ${
                        active
                          ? 'border-brand-ocean bg-brand-ocean text-white shadow-sm'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-300'
                      }`}
                    >
                      {active && <Check className="h-3.5 w-3.5" />}
                      <span>{extra.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Vista previa interactiva en vivo */}
          <div className="flex flex-col rounded-2xl bg-brand-deep p-4 text-white sm:p-6 lg:col-span-6">
            <div className="flex items-center justify-between text-xs text-sky-200">
              <span className="font-bold uppercase tracking-wider">Vista previa de diseño</span>
              <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-semibold">
                {projectType.label}
              </span>
            </div>

            {/* Plano SVG dinámico */}
            <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-[#123824]/90 p-2">
              <svg
                viewBox="0 0 320 190"
                className="h-44 w-full sm:h-52"
                role="img"
                aria-label={`Plano interactivo de piscina ${size.label}`}
              >
                <defs>
                  <linearGradient id="waterGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor={hasLed ? '#38BDF8' : '#0EA5E9'} />
                    <stop offset="100%" stopColor={hasLed ? '#0284C7' : '#0369A1'} />
                  </linearGradient>
                </defs>

                {/* Césped sutil */}
                <rect x="0" y="0" width="320" height="190" fill="#17452C" rx="12" />

                {/* Borde atérmico */}
                {hasAtermico && (
                  <rect
                    x={blueprint.x - 10}
                    y={blueprint.y - 10}
                    width={blueprint.w + 20}
                    height={blueprint.h + 20}
                    rx="10"
                    fill="#EFECE6"
                    stroke="#D6D3CD"
                    strokeWidth="1.5"
                  />
                )}

                {/* Espejo de agua */}
                <rect
                  x={blueprint.x}
                  y={blueprint.y}
                  width={blueprint.w}
                  height={blueprint.h}
                  rx="6"
                  fill="url(#waterGrad)"
                  stroke="#BAE6FD"
                  strokeWidth="2"
                />

                {/* Playa húmeda */}
                {hasPlaya && (
                  <rect
                    x={blueprint.x + 2}
                    y={blueprint.y + 2}
                    width={Math.max(26, Math.round(blueprint.w * 0.24))}
                    height={blueprint.h - 4}
                    rx="4"
                    fill="#7DD3FC"
                    fillOpacity="0.65"
                  />
                )}

                {/* Luces LED */}
                {hasLed && (
                  <>
                    <circle
                      cx={blueprint.x + Math.round(blueprint.w * 0.35)}
                      cy={blueprint.y + 7}
                      r="4"
                      fill="#E0F2FE"
                    />
                    <circle
                      cx={blueprint.x + Math.round(blueprint.w * 0.72)}
                      cy={blueprint.y + 7}
                      r="4"
                      fill="#E0F2FE"
                    />
                    <circle
                      cx={blueprint.x + Math.round(blueprint.w * 0.55)}
                      cy={blueprint.y + blueprint.h - 7}
                      r="4"
                      fill="#E0F2FE"
                    />
                  </>
                )}

                {/* Cascada */}
                {hasCascada && (
                  <g>
                    <rect
                      x={blueprint.x + blueprint.w - 4}
                      y={blueprint.y + Math.round(blueprint.h / 2) - 14}
                      width="10"
                      height="28"
                      rx="2"
                      fill="#CBD5E1"
                    />
                    <path
                      d={`M${blueprint.x + blueprint.w - 4} ${blueprint.y + Math.round(blueprint.h / 2) - 10} H${blueprint.x + blueprint.w - 18}`}
                      stroke="#E0F2FE"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <path
                      d={`M${blueprint.x + blueprint.w - 4} ${blueprint.y + Math.round(blueprint.h / 2)} H${blueprint.x + blueprint.w - 22}`}
                      stroke="#BAE6FD"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <path
                      d={`M${blueprint.x + blueprint.w - 4} ${blueprint.y + Math.round(blueprint.h / 2) + 10} H${blueprint.x + blueprint.w - 16}`}
                      stroke="#E0F2FE"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </g>
                )}

                {/* Etiquetas de medidas */}
                <text
                  x="160"
                  y={blueprint.y - 14}
                  textAnchor="middle"
                  fill="#E0F2FE"
                  fontSize="11"
                  fontWeight="700"
                >
                  {size.length.toFixed(2).replace('.', ',')} m
                </text>
                <text
                  x={blueprint.x - 16}
                  y="99"
                  textAnchor="end"
                  fill="#E0F2FE"
                  fontSize="11"
                  fontWeight="700"
                >
                  {size.width.toFixed(2).replace('.', ',')} m
                </text>
              </svg>
            </div>

            {/* Métricas en vivo */}
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl bg-white/10 px-2 py-2.5">
                <Ruler className="mx-auto h-4 w-4 text-sky-300" />
                <div className="mt-1 text-xs font-extrabold">{metrics.area} m²</div>
                <div className="text-[10px] text-sky-200/80">Espejo de agua</div>
              </div>
              <div className="rounded-xl bg-white/10 px-2 py-2.5">
                <Droplets className="mx-auto h-4 w-4 text-sky-300" />
                <div className="mt-1 text-xs font-extrabold">{metrics.liters} L</div>
                <div className="text-[10px] text-sky-200/80">Capacidad aprox.</div>
              </div>
              <div className="rounded-xl bg-white/10 px-2 py-2.5">
                <Timer className="mx-auto h-4 w-4 text-sky-300" />
                <div className="mt-1 text-xs font-extrabold">{projectType.duration}</div>
                <div className="text-[10px] text-sky-200/80">Tiempo estimado</div>
              </div>
            </div>

            <a
              href={getWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-5 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-emerald-600"
            >
              <MessageCircle className="h-5 w-5" />
              <span>Enviar este diseño por WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
