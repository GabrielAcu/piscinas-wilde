import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { ZONA_SUR_CITIES } from '../data/seoRoutes';

export function LocalCoverageSection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-sky-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-ocean">
              Cobertura local en GBA Sur
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
              Trabajamos en Wilde y toda Zona Sur
            </h2>
            <p className="mt-3 text-base text-slate-600 sm:text-lg">
              Elegí tu localidad para conocer cómo trabajamos, tiempos de obra y asesoramiento sin
              cargo en tu barrio.
            </p>
          </div>
          <Link
            to="/zonas"
            className="inline-flex items-center gap-2 self-start rounded-full border border-slate-200 px-5 py-2.5 text-sm font-bold text-brand-navy transition hover:border-brand-ocean hover:text-brand-ocean"
          >
            <span>Ver todas las zonas</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {ZONA_SUR_CITIES.map((city) => (
            <Link
              key={city.slug}
              to={`/zonas/${city.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-brand-sand p-5 transition-all hover:-translate-y-1 hover:border-sky-300 hover:bg-white hover:shadow-water"
            >
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-navy text-sky-300">
                  <MapPin className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-extrabold text-brand-navy group-hover:text-brand-ocean">
                  Piscinas en {city.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {city.neighborhoods.slice(0, 3).join(', ')} y alrededores.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-brand-ocean">
                <span>Ver detalle</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
