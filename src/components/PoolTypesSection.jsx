import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { FALLBACK_POOL_IMAGE, POOL_TYPES } from '../data/siteContent';
import { getWhatsAppUrl } from '../config/brand';

export function PoolTypesSection() {
  return (
    <section id="piscinas" className="bg-brand-sand py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-sky-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-ocean">
            Construimos tu proyecto desde cero
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
            Hacemos piscinas de Hormigón y Fibra
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            Adaptamos cada proyecto a las medidas de tu terreno, tus tiempos y el estilo que buscás
            para tu casa.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {POOL_TYPES.map((pool, idx) => {
            const detailRoute =
              pool.id === 'hormigon' ? '/piscinas-hormigon' : '/piscinas-fibra';
            return (
              <motion.article
                key={pool.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-water transition-all hover:-translate-y-1"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-200">
                  <img
                    src={pool.image}
                    alt={pool.title}
                    onError={(e) => {
                      e.currentTarget.src = pool.fallbackImage || FALLBACK_POOL_IMAGE;
                    }}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/75 via-transparent to-transparent" />
                  <span className="absolute left-5 top-5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold text-brand-navy shadow">
                    {pool.badge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <h3 className="font-display text-2xl font-extrabold text-brand-navy">
                    {pool.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {pool.subtitle}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {pool.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-ocean" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-col gap-2.5 border-t border-slate-100 pt-5 sm:flex-row">
                    <Link
                      to={detailRoute}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3.5 text-sm font-bold text-brand-navy transition hover:border-brand-ocean hover:bg-sky-50"
                    >
                      <span>Ver detalles técnicos</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <a
                      href={getWhatsAppUrl(pool.ctaMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-brand-navy px-5 py-3.5 text-sm font-bold text-white transition-all hover:bg-brand-royal"
                    >
                      <MessageCircle className="h-4 w-4 text-sky-300" />
                      <span>Cotizar {pool.id === 'hormigon' ? 'Hormigón' : 'Fibra'}</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
