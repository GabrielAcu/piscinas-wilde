import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  MapPin,
  MessageCircle,
  SlidersHorizontal,
} from 'lucide-react';
import { BRAND, getWhatsAppUrl } from '../config/brand';

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[82vh] items-center overflow-hidden bg-brand-deep pt-24 pb-12 sm:min-h-[88vh]"
    >
      <img
        src="/images/hero-pool.jpg"
        alt="Piscina de hormigón moderna construida en Wilde con cascada y borde atérmico"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-brand-deep/95 via-brand-navy/75 to-brand-navy/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-deep via-transparent to-brand-deep/45" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 rounded-full border border-sky-300/30 bg-white/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-sky-200 backdrop-blur-md sm:text-xs"
          >
            <MapPin className="h-3.5 w-3.5 text-sky-300" />
            <span>{BRAND.location} · Zona Sur</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="mt-5 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Tu lugar de verano,{' '}
            <span className="text-gradient-aqua">todo el año.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="mt-4 max-w-xl text-base leading-snug text-sky-100/90 sm:text-lg"
          >
            Hormigón armado, fibra y remodelaciones llave en mano. Elegí medidas en segundos y
            pedí tu presupuesto directo.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href="#armar-pileta"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-brand-ocean px-6 py-4 text-base font-extrabold text-white shadow-glow-aqua transition-all hover:-translate-y-0.5 hover:bg-sky-500"
            >
              <SlidersHorizontal className="h-5 w-5" />
              <span>Armar mi pileta en 30 seg</span>
            </a>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-6 py-4 text-base font-bold text-white shadow-lg transition hover:bg-emerald-600"
            >
              <MessageCircle className="h-5 w-5" />
              <span>WhatsApp directo</span>
            </a>
          </motion.div>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-sky-100/85 sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-sky-300" />
              Presupuesto por WhatsApp sin cargo
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-sky-300" />
              Prueba sin pérdidas
            </span>
            <Link to="/obras" className="font-bold text-sky-300 underline-offset-4 hover:underline">
              Ver galería de obras →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
