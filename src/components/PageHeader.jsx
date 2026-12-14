import { Link } from 'react-router-dom';
import { ChevronRight, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../config/brand';

export function PageHeader({
  badge,
  title,
  subtitle,
  breadcrumbs = [],
  ctaText = 'Pedir presupuesto sin cargo',
  ctaMessage,
}) {
  return (
    <section className="relative overflow-hidden bg-water-gradient pt-32 pb-16 text-white sm:pt-36 sm:pb-20">
      <div className="absolute inset-0 opacity-20">
        <img
          src="/images/hero-pool.jpg"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-brand-deep/80 via-brand-navy/85 to-brand-deep" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Ruta de navegación" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-sky-200/85">
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <span key={crumb.to} className="inline-flex items-center gap-1.5">
                  {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-sky-300/60" />}
                  {isLast ? (
                    <span className="font-semibold text-white">{crumb.label}</span>
                  ) : (
                    <Link to={crumb.to} className="hover:text-white hover:underline">
                      {crumb.label}
                    </Link>
                  )}
                </span>
              );
            })}
          </nav>
        )}

        {badge && (
          <span className="inline-block rounded-full border border-sky-300/30 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-200">
            {badge}
          </span>
        )}

        <h1 className="mt-4 max-w-4xl font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-sky-100/90 sm:text-lg">
            {subtitle}
          </p>
        )}

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href={getWhatsAppUrl(ctaMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-emerald-600"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{ctaText}</span>
          </a>
          <Link
            to="/obras"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20"
          >
            Ver obras realizadas
          </Link>
        </div>
      </div>
    </section>
  );
}
