import { useState } from 'react';
import {
  Compass,
  Droplets,
  Filter,
  Layers,
  MessageCircle,
  PaintRoller,
  Pipette,
  ShieldCheck,
  Sparkles,
  Wrench,
  Zap,
} from 'lucide-react';
import { SERVICES } from '../data/siteContent';
import { getWhatsAppUrl } from '../config/brand';

const ICON_MAP = {
  Wrench,
  Filter,
  Pipette,
  Zap,
  Droplets,
  PaintRoller,
  Sparkles,
  ShieldCheck,
  Layers,
  Compass,
};

const CATEGORIES = ['Todos', 'Equipamiento', 'Instalaciones', 'Renovación', 'Mantenimiento'];

export function ServicesSection() {
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  const filteredServices =
    selectedCategory === 'Todos'
      ? SERVICES
      : SERVICES.filter((s) => s.category === selectedCategory);

  return (
    <section id="servicios" className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <span className="inline-block rounded-full bg-sky-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-ocean">
              Qué resolvemos
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
              Nuestros Servicios
            </h2>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                    active
                      ? 'bg-brand-navy text-white shadow'
                      : 'bg-slate-100 text-slate-600 hover:bg-sky-50 hover:text-brand-ocean'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
          {filteredServices.map((service) => {
            const Icon = ICON_MAP[service.icon] || Wrench;
            return (
              <a
                key={service.id}
                href={getWhatsAppUrl(
                  `Hola Piscinas Wilde! Quiero consultar por el servicio de: ${service.title}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 transition-all hover:-translate-y-1 hover:border-sky-300 hover:bg-white hover:shadow-md sm:p-5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-navy text-sky-300 shadow-sm">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="mt-3 text-[10px] font-bold uppercase tracking-wider text-brand-ocean">
                  {service.category}
                </span>
                <h3 className="mt-1 font-display text-sm font-bold leading-snug text-brand-navy group-hover:text-brand-ocean sm:text-base">
                  {service.title}
                </h3>
                <p className="mt-1.5 hidden text-xs leading-relaxed text-slate-600 sm:block">
                  {service.description}
                </p>
              </a>
            );
          })}
        </div>

        <div className="mt-8 overflow-hidden rounded-3xl bg-water-gradient p-6 text-white shadow-water sm:p-9">
          <div className="flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-center">
            <div>
              <h3 className="font-display text-xl font-extrabold sm:text-2xl">
                ¿Tu pileta pierde agua o está deteriorada?
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-sky-100/90 sm:text-sm">
                Mandanos una foto por WhatsApp y te decimos en el día qué necesita.
              </p>
            </div>
            <a
              href={getWhatsAppUrl(
                'Hola Piscinas Wilde! Te paso foto/consulta por reparación o renovación de mi piscina.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-emerald-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-emerald-600"
            >
              <MessageCircle className="h-5 w-5" />
              <span>Mandar foto por WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
