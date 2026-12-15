import { useRef, useState } from 'react';
import { MoveHorizontal, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../config/brand';

const CASES = [
  {
    id: 'renovacion',
    label: 'Renovación integral',
    location: 'Wilde · Pintura, LED y puesta a punto',
    beforeImg:
      'https://images.unsplash.com/photo-1562778612-e1e0cda9915c?auto=format&fit=crop&w=1200&q=80',
    afterImg: '/images/hero-pool.jpg',
    beforeFilter: 'saturate(0.45) contrast(1.1) brightness(0.78) sepia(0.25)',
    cta: 'Hola Piscinas Wilde! Tengo una pileta para renovar y quiero consultar presupuesto.',
  },
  {
    id: 'obra-nueva',
    label: 'Hormigón con playa húmeda',
    location: 'Quilmes · Diseño a medida llave en mano',
    beforeImg: '/images/hormigon-pool.jpg',
    afterImg: '/images/hero-pool.jpg',
    beforeFilter: 'grayscale(0.7) brightness(0.8)',
    cta: 'Hola Piscinas Wilde! Vi el antes y después en su web y quiero consultar por mi pileta.',
  },
];

export function BeforeAfterSlider({ cases: customCases }) {
  const activeList = customCases && customCases.length > 0 ? customCases : CASES;
  const [caseIdx, setCaseIdx] = useState(0);
  const [pos, setPos] = useState(50);
  const boxRef = useRef(null);
  const draggingRef = useRef(false);

  const current = activeList[caseIdx] || activeList[0];

  const updatePosFromClientX = (clientX) => {
    const el = boxRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(5, Math.min(95, Math.round(pct))));
  };

  return (
    <section className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-block rounded-full bg-sky-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-ocean">
              Resultados reales
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
              Deslizá y mirá el cambio
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
              Mové la barra con el dedo para comparar el estado inicial y el resultado final.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {activeList.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setCaseIdx(idx);
                  setPos(50);
                }}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  caseIdx === idx
                    ? 'bg-brand-navy text-white shadow'
                    : 'bg-slate-100 text-slate-600 hover:bg-sky-50'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div
          ref={boxRef}
          onPointerDown={(e) => {
            draggingRef.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            updatePosFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (!draggingRef.current) return;
            updatePosFromClientX(e.clientX);
          }}
          onPointerUp={() => {
            draggingRef.current = false;
          }}
          className="relative mt-6 aspect-[4/3] w-full cursor-ew-resize select-none overflow-hidden rounded-3xl bg-brand-deep shadow-water touch-none sm:aspect-[16/9]"
        >
          {/* Imagen DESPUÉS (fondo completo) */}
          <img
            src={current.afterImg}
            alt={`Después — ${current.label}`}
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover"
          />

          {/* Imagen ANTES (recortada según pos%) */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          >
            <img
              src={current.beforeImg}
              alt={`Antes — ${current.label}`}
              draggable={false}
              style={current.beforeFilter ? { filter: current.beforeFilter } : undefined}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Etiquetas */}
          <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-brand-deep/80 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white backdrop-blur-sm">
            Antes
          </span>
          <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-emerald-500 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white shadow">
            Después
          </span>

          {/* Línea divisoria + manija táctil */}
          <div
            className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_12px_rgba(255,255,255,0.9)]"
            style={{ left: `${pos}%` }}
          >
            <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-brand-navy text-sky-300 shadow-xl">
              <MoveHorizontal className="h-5 w-5" />
            </div>
          </div>

          {/* Control accesible */}
          <input
            type="range"
            min={5}
            max={95}
            value={pos}
            onChange={(e) => setPos(Number(e.target.value))}
            aria-label="Deslizar comparación antes y después"
            className="sr-only"
          />
        </div>

        <div className="mt-4 flex flex-col items-start justify-between gap-3 rounded-2xl bg-brand-sand px-5 py-4 sm:flex-row sm:items-center">
          <p className="text-xs font-semibold text-brand-navy sm:text-sm">{current.location}</p>
          <a
            href={getWhatsAppUrl(current.cta)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-2.5 text-xs font-bold text-white shadow transition hover:bg-emerald-600 sm:text-sm"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Mandanos foto de tu pileta</span>
          </a>
        </div>
      </div>
    </section>
  );
}
