import { useState } from 'react';
import { motion } from 'framer-motion';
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
    <section id="servicios" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-sky-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-ocean">
              Soluciones integrales
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
              Nuestros Servicios
            </h2>
            <p className="mt-3 text-base text-slate-600 sm:text-lg">
              Construimos, instalamos, reparamos y cuidamos tu piscina para que la disfrutes sin
              preocupaciones.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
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

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {filteredServices.map((service, idx) => {
            const Icon = ICON_MAP[service.icon] || Wrench;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
                className="flex flex-col rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 transition-all hover:-translate-y-1 hover:border-sky-300 hover:bg-white hover:shadow-lg"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-navy text-sky-300 shadow-sm">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="mt-4 text-[11px] font-bold uppercase tracking-wider text-brand-ocean">
                  {service.category}
                </span>
                <h3 className="mt-1 font-display text-base font-bold leading-snug text-brand-navy">
                  {service.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12 overflow-hidden rounded-3xl bg-water-gradient p-7 text-white shadow-water sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-400/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-sky-200">
                <Sparkles className="h-3.5 w-3.5" />
                Renovación y puesta a punto
              </span>
              <h3 className="mt-3 font-display text-2xl font-extrabold sm:text-3xl">
                ¿Tu piscina necesita un cambio o tiene pérdidas?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-sky-100/90 sm:text-base">
                No dejes que una piscina deteriorada arruine tu espacio. Hacemos impermeabilización,
                reparación de filtraciones, pintura, cambio de revestimientos y puesta a punto de
                bombas y filtros.
              </p>
            </div>
            <a
              href={getWhatsAppUrl(
                'Hola Piscinas Wilde! Quiero consultar por renovación / reparación / puesta a punto de mi piscina.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-emerald-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-emerald-600"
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
