import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { BRAND, getWhatsAppUrl } from '../config/brand';

const TRUST_ITEMS = [
  { icon: ShieldCheck, text: 'Calidad que se comprueba' },
  { icon: Award, text: 'Hormigón armado y fibra' },
  { icon: Sparkles, text: 'Presupuesto sin cargo' },
  { icon: MapPin, text: 'Wilde y toda Zona Sur' },
];

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[92vh] items-center overflow-hidden bg-brand-deep pt-24 pb-16"
    >
      <img
        src="/images/hero-pool.jpg"
        alt="Piscina de hormigón moderna construida en Wilde con cascada y borde atérmico"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-brand-deep/95 via-brand-navy/80 to-brand-navy/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-deep via-transparent to-brand-deep/40" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 rounded-full border border-sky-300/30 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-sky-200 backdrop-blur-md"
          >
            <MapPin className="h-3.5 w-3.5 text-sky-300" />
            <span>{BRAND.location} · Avellaneda, Quilmes, Lanús y Zona Sur</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Tu lugar de verano,{' '}
            <span className="text-gradient-aqua">todo el año.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-sky-100/90 sm:text-lg"
          >
            En <strong>Piscinas Wilde</strong> construimos piscinas de{' '}
            <strong>hormigón armado</strong> y <strong>fibra</strong> pensadas para tu espacio y
            tu familia. También realizamos remodelaciones integrales, reparación de filtraciones,
            pintura, bombas, filtros y mantenimiento completo en toda Zona Sur.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-emerald-500 px-7 py-4 text-base font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-emerald-600"
            >
              <MessageCircle className="h-5 w-5" />
              <span>Pedir presupuesto sin cargo</span>
            </a>

            <Link
              to="/obras"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-4 text-base font-semibold text-white backdrop-blur-md transition-all hover:bg-white/20"
            >
              <span>Ver obras realizadas</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.34 }}
            className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-sky-100/85"
          >
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-sky-300" />
              Atención personalizada
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-sky-300" />
              Prueba hidráulica sin pérdidas
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-sky-300" />
              Llave en mano
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-14 grid grid-cols-2 gap-3 rounded-2xl border border-white/15 bg-brand-navy/65 p-4 backdrop-blur-md sm:grid-cols-4 sm:gap-6 sm:p-5"
        >
          {TRUST_ITEMS.map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-400/20 text-sky-300">
                <Icon className="h-5 w-5" />
              </div>
              <span className="text-xs font-semibold text-white sm:text-sm">{text}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
