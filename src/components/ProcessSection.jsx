import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { PROCESS_STEPS } from '../data/siteContent';

export function ProcessSection() {
  return (
    <section id="proceso" className="bg-water-gradient py-20 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-sky-400/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-200">
              Cómo trabajamos
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Una piscina no empieza cuando la llenamos de agua
            </h2>
            <p className="mt-3 text-base text-sky-100/85 sm:text-lg">
              Cuidamos cada etapa de la obra para que luzca impecable el primer día y dure décadas
              sin filtraciones ni sorpresas.
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 self-start rounded-2xl border border-sky-300/25 bg-white/10 px-4 py-3 text-sm font-semibold text-sky-100 backdrop-blur-md">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
            <span>Sin pérdidas · Calidad que se comprueba</span>
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="relative rounded-3xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm transition hover:bg-white/10"
            >
              <div className="font-display text-4xl font-extrabold text-sky-400/90">
                {item.step}
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-white">{item.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-sky-100/80">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
