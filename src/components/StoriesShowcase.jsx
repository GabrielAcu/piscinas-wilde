import { useState } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle, Play, X } from 'lucide-react';
import { FALLBACK_POOL_IMAGE } from '../data/siteContent';
import { getWhatsAppUrl } from '../config/brand';

const STORIES = [
  {
    id: 'st-1',
    label: 'Escalera y pintura',
    tag: 'Obra real',
    image: '/images/obras/obra-pintura-escalera.jpg',
    caption: 'Escalera romana completa, skimmer nuevo, luces LED y borde atérmico.',
  },
  {
    id: 'st-2',
    label: 'Sala máquinas',
    tag: 'Bombas y filtros',
    image: '/images/obras/obra-sala-maquinas.jpg',
    caption: 'Instalación completa de filtro, bomba, 3 llaves esféricas y tablero.',
  },
  {
    id: 'st-3',
    label: 'Luces noche',
    tag: 'Iluminación LED',
    image: '/images/obras/obra-luces-nocturna.jpg',
    caption: 'Iluminación LED subacuática 12V lista para disfrutar de noche.',
  },
  {
    id: 'st-4',
    label: 'Sin pérdidas',
    tag: 'Prueba hidráulica',
    image: '/images/obras/obra-prueba-hidraulica-1.jpg',
    caption: 'Control de estanqueidad y nivelación antes de la terminación final.',
  },
  {
    id: 'st-5',
    label: 'Retornos',
    tag: 'Terminaciones',
    image: '/images/obras/obra-detalle-retorno.jpg',
    caption: 'Pintura impermeable, retornos orientables y losetas atérmicas.',
  },
  {
    id: 'st-6',
    label: 'Playa húmeda',
    tag: 'Diseño a medida',
    image: '/images/hormigon-pool.jpg',
    caption: 'Playa húmeda con venecitas y solárium pensado para toda la familia.',
  },
];

export function StoriesShowcase() {
  const [openIdx, setOpenIdx] = useState(null);
  const current = openIdx !== null ? STORIES[openIdx] : null;

  return (
    <section className="border-b border-slate-200/80 bg-white py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-extrabold uppercase tracking-wider text-brand-navy">
            Historias de obra · Tocá para ver
          </span>
          <span className="text-[11px] font-semibold text-brand-ocean">
            Deslizá →
          </span>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {STORIES.map((story, idx) => (
            <button
              key={story.id}
              type="button"
              onClick={() => setOpenIdx(idx)}
              className="group flex shrink-0 snap-start flex-col items-center gap-1.5 text-center"
            >
              <div className="relative rounded-full bg-gradient-to-tr from-brand-navy via-brand-ocean to-sky-300 p-[3px] transition-transform group-hover:scale-105">
                <div className="relative h-16 w-16 overflow-hidden rounded-full border-2 border-white bg-slate-200 sm:h-20 sm:w-20">
                  <img
                    src={story.image}
                    alt={story.label}
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_POOL_IMAGE;
                    }}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute bottom-1 right-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand-navy/85 text-white">
                    <Play className="ml-0.5 h-2.5 w-2.5 fill-current" />
                  </span>
                </div>
              </div>
              <span className="max-w-[82px] truncate text-[11px] font-bold text-slate-700">
                {story.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {current && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 backdrop-blur-sm"
          onClick={() => setOpenIdx(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative aspect-[9/16] w-full max-w-sm overflow-hidden rounded-3xl bg-brand-deep shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute inset-x-3 top-3 z-20 flex gap-1.5">
              {STORIES.map((s, idx) => (
                <div
                  key={s.id}
                  className="h-1 flex-1 overflow-hidden rounded-full bg-white/30"
                >
                  <div
                    className={`h-full rounded-full transition-all ${
                      idx <= openIdx ? 'w-full bg-white' : 'w-0'
                    }`}
                  />
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setOpenIdx(null)}
              aria-label="Cerrar historia"
              className="absolute right-3 top-6 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <img
              src={current.image}
              alt={current.label}
              onError={(e) => {
                e.currentTarget.src = FALLBACK_POOL_IMAGE;
              }}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/40" />

            <button
              type="button"
              onClick={() => setOpenIdx((prev) => (prev - 1 + STORIES.length) % STORIES.length)}
              aria-label="Historia anterior"
              className="absolute left-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setOpenIdx((prev) => (prev + 1) % STORIES.length)}
              aria-label="Siguiente historia"
              className="absolute right-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <div className="absolute inset-x-0 bottom-0 z-20 p-5 text-white">
              <span className="inline-block rounded-full bg-sky-500/85 px-3 py-1 text-[11px] font-bold uppercase">
                {current.tag}
              </span>
              <p className="mt-2 text-sm font-medium leading-snug text-white/95">
                {current.caption}
              </p>
              <a
                href={getWhatsAppUrl(
                  `Hola Piscinas Wilde! Vi "${current.label}" en sus historias y quiero pedir presupuesto.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-500 py-3 text-sm font-bold text-white shadow-lg"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Quiero algo así · WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
