import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MapPin, MessageCircle } from 'lucide-react';
import { Layout } from '../components/Layout';
import { SeoHead } from '../components/SeoHead';
import { PageHeader } from '../components/PageHeader';
import { PoolTypesSection } from '../components/PoolTypesSection';
import { SEO_ROUTES, ZONA_SUR_CITIES } from '../data/seoRoutes';
import { getWhatsAppUrl } from '../config/brand';

const GENERAL_SEO = SEO_ROUTES.find((r) => r.path === '/zonas');

export function ZonasPage() {
  const { ciudad } = useParams();

  if (ciudad) {
    const city = ZONA_SUR_CITIES.find((c) => c.slug === ciudad.toLowerCase());
    if (!city) {
      return <Navigate to="/zonas" replace />;
    }

    const citySeo = SEO_ROUTES.find((r) => r.path === `/zonas/${city.slug}`);

    return (
      <Layout>
        <SeoHead
          title={citySeo.title}
          description={citySeo.description}
          keywords={citySeo.keywords}
          path={`/zonas/${city.slug}`}
          breadcrumbs={[
            { label: 'Inicio', to: '/' },
            { label: 'Zonas', to: '/zonas' },
            { label: city.name, to: `/zonas/${city.slug}` },
          ]}
          service={{
            name: `Construcción y Mantenimiento de Piscinas en ${city.name}`,
            description: city.description,
            serviceType: 'Construcción y remodelación de piscinas',
          }}
        />

        <PageHeader
          badge={`Partido de ${city.partido} · Zona Sur`}
          title={city.h1}
          subtitle={city.intro}
          breadcrumbs={[
            { label: 'Inicio', to: '/' },
            { label: 'Zonas', to: '/zonas' },
            { label: city.name, to: `/zonas/${city.slug}` },
          ]}
          ctaText={`Pedir presupuesto en ${city.name}`}
          ctaMessage={`Hola Piscinas Wilde! Soy de ${city.name} y quiero pedir presupuesto para mi piscina.`}
        />

        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-7">
                <h2 className="font-display text-2xl font-extrabold text-brand-navy sm:text-3xl">
                  Servicio completo en {city.name} y alrededores
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  Realizamos presupuesto orientativo por WhatsApp sin cargo y coordinamos visita
                  técnica en domicilio según distancia (100% descontable si se realiza el trabajo)
                  para evaluar dimensiones, accesos y características del terreno.
                </p>

                <ul className="mt-6 space-y-3.5">
                  {city.localHighlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-brand-sand p-4 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-ocean" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-brand-sand p-6 lg:col-span-5 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-ocean">
                  <MapPin className="h-4 w-4" />
                  <span>Barrios que cubrimos en {city.name}</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {city.neighborhoods.map((barrio) => (
                    <span
                      key={barrio}
                      className="rounded-full border border-sky-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-brand-navy"
                    >
                      {barrio}
                    </span>
                  ))}
                </div>

                <div className="mt-8 border-t border-slate-200 pt-6">
                  <p className="font-display text-base font-bold text-brand-navy">
                    ¿Querés coordinar una visita en {city.name}?
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Escribinos por WhatsApp con las medidas aproximadas de tu espacio.
                  </p>
                  <a
                    href={getWhatsAppUrl(
                      `Hola Piscinas Wilde! Estoy en ${city.name} y quiero coordinar presupuesto.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-5 py-3.5 text-sm font-bold text-white shadow transition hover:bg-emerald-600"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Consultar por WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-14 border-t border-slate-200 pt-10">
              <h3 className="font-display text-lg font-bold text-brand-navy">
                Otras localidades de Zona Sur donde trabajamos
              </h3>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {ZONA_SUR_CITIES.filter((c) => c.slug !== city.slug).map((other) => (
                  <Link
                    key={other.slug}
                    to={`/zonas/${other.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-brand-navy transition hover:border-brand-ocean hover:text-brand-ocean"
                  >
                    <span>Piscinas en {other.name}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <PoolTypesSection />
      </Layout>
    );
  }

  return (
    <Layout>
      <SeoHead
        title={GENERAL_SEO.title}
        description={GENERAL_SEO.description}
        keywords={GENERAL_SEO.keywords}
        path="/zonas"
        breadcrumbs={[
          { label: 'Inicio', to: '/' },
          { label: 'Zonas de Cobertura', to: '/zonas' },
        ]}
      />

      <PageHeader
        badge="Wilde · GBA Sur y alrededores"
        title="Zonas de Cobertura en Zona Sur"
        subtitle="Nuestra base está en Wilde (Avellaneda) y trabajamos en toda Zona Sur y donde nos llamen dentro de Buenos Aires, con visita técnica y presupuesto sin cargo."
        breadcrumbs={[
          { label: 'Inicio', to: '/' },
          { label: 'Zonas de Cobertura', to: '/zonas' },
        ]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ZONA_SUR_CITIES.map((c) => (
              <Link
                key={c.slug}
                to={`/zonas/${c.slug}`}
                className="group flex flex-col justify-between rounded-3xl border border-slate-200 bg-brand-sand p-7 transition-all hover:-translate-y-1 hover:border-sky-300 hover:bg-white hover:shadow-water"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-brand-ocean">
                    <MapPin className="h-3.5 w-3.5" />
                    Partido de {c.partido}
                  </span>
                  <h2 className="mt-4 font-display text-2xl font-extrabold text-brand-navy group-hover:text-brand-ocean">
                    Piscinas en {c.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{c.intro}</p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-200/80 pt-4 text-xs font-bold text-brand-ocean">
                  <span>{c.neighborhoods.slice(0, 3).join(' · ')}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
