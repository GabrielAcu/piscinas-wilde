import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, Droplets, MessageCircle, ShieldCheck, Sparkles } from 'lucide-react';
import { Layout } from '../components/Layout';
import { SeoHead } from '../components/SeoHead';
import { PageHeader } from '../components/PageHeader';
import { LocalCoverageSection } from '../components/LocalCoverageSection';
import { SEO_ROUTES } from '../data/seoRoutes';
import { FALLBACK_POOL_IMAGE } from '../data/siteContent';
import { getWhatsAppUrl } from '../config/brand';

const SEO = SEO_ROUTES.find((r) => r.path === '/piscinas-fibra');

const FIBRA_MODELS = [
  { name: 'Compacta Urbana', size: '5,00 × 2,80 m', depth: '1,30 m', ideal: 'Patios y PH chicos' },
  { name: 'Familiar Clásica', size: '6,00 × 3,00 m', depth: '1,40 m', ideal: 'Jardines medianos' },
  { name: 'Con Solárium Húmedo', size: '7,00 × 3,40 m', depth: '1,45 m', ideal: 'Familias y relax' },
  { name: 'Gran Formato', size: '8,00 × 3,50 m', depth: '1,50 m', ideal: 'Parques amplios' },
];

const FIBRA_BENEFITS = [
  {
    icon: Clock,
    title: 'Instalación rápida en pocos días',
    desc: 'Minimizamos tiempos y suciedad de obra húmeda para que empieces a disfrutar el verano mucho antes.',
  },
  {
    icon: Sparkles,
    title: 'Superficie lisa y antideslizante',
    desc: 'Terminación suave al tacto con escalera cómoda incorporada, sin juntas ásperas y fácil de limpiar.',
  },
  {
    icon: Droplets,
    title: 'Menor consumo de productos',
    desc: 'La superficie no porosa evita la acumulación de algas y no requiere repintado anual periódico.',
  },
  {
    icon: ShieldCheck,
    title: 'Asiento técnico para napas de Zona Sur',
    desc: 'Evaluamos el suelo y realizamos una correcta cama de apoyo y contrapeso hidráulico para evitar movimientos.',
  },
];

export function FibraPage() {
  return (
    <Layout>
      <SeoHead
        title={SEO.title}
        description={SEO.description}
        keywords={SEO.keywords}
        path="/piscinas-fibra"
        breadcrumbs={[
          { label: 'Inicio', to: '/' },
          { label: 'Piscinas de Fibra', to: '/piscinas-fibra' },
        ]}
        service={{
          name: 'Instalación de Piscinas de Fibra',
          description: SEO.description,
          serviceType: 'Instalación de piscinas de fibra de vidrio',
        }}
      />

      <PageHeader
        badge="Instalación rápida · Llave en mano"
        title="Piscinas de Fibra en Wilde y Zona Sur"
        subtitle="La alternativa más ágil y práctica para tener tu piscina lista en pocos días, con equipo de filtrado completo, borde atérmico y colocación garantizada."
        breadcrumbs={[
          { label: 'Inicio', to: '/' },
          { label: 'Piscinas de Fibra', to: '/piscinas-fibra' },
        ]}
        ctaText="Consultar modelos y precios"
        ctaMessage="Hola Piscinas Wilde! Quiero consultar modelos, medidas y presupuesto por una piscina de fibra instalada."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <img
                src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=85"
                alt="Piscina de fibra instalada con borde atérmico en jardín"
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_POOL_IMAGE;
                }}
                className="w-full rounded-3xl object-cover shadow-water"
              />
            </div>

            <div className="lg:col-span-6">
              <span className="inline-block rounded-full bg-sky-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-ocean">
                Práctica y duradera
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-brand-navy">
                Ventajas de nuestras piletas de fibra
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Nos encargamos de todo el proceso: excavación, nivelación, colocación hidráulica,
                bomba, filtro, vereda atérmica perimetral y puesta en marcha.
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {FIBRA_BENEFITS.map(({ icon: Icon, title, desc }) => (
                  <div
                    key={title}
                    className="rounded-2xl border border-slate-200 bg-brand-sand p-4"
                  >
                    <Icon className="h-6 w-6 text-brand-ocean" />
                    <h3 className="mt-2.5 font-display text-sm font-bold text-brand-navy">
                      {title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-16">
            <h2 className="text-center font-display text-2xl font-extrabold text-brand-navy sm:text-3xl">
              Medidas más solicitadas
            </h2>
            <p className="mt-2 text-center text-sm text-slate-600 sm:text-base">
              Todas incluyen asesoramiento previo en tu domicilio para verificar accesos y
              ubicación óptima.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {FIBRA_MODELS.map((m) => (
                <div
                  key={m.name}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-brand-sand p-6"
                >
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-ocean">
                      {m.ideal}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-extrabold text-brand-navy">
                      {m.name}
                    </h3>
                    <div className="mt-4 space-y-1.5 text-sm text-slate-700">
                      <p className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-brand-ocean" />
                        <span>Medidas: <strong>{m.size}</strong></span>
                      </p>
                      <p className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-brand-ocean" />
                        <span>Profundidad: {m.depth}</span>
                      </p>
                    </div>
                  </div>

                  <a
                    href={getWhatsAppUrl(
                      `Hola Piscinas Wilde! Quiero cotizar la piscina de fibra modelo ${m.name} (${m.size}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-navy px-4 py-3 text-xs font-bold text-white transition hover:bg-brand-royal"
                  >
                    <MessageCircle className="h-4 w-4 text-sky-300" />
                    <span>Cotizar {m.size}</span>
                  </a>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <Link
                to="/piscinas-hormigon"
                className="text-sm font-bold text-brand-ocean hover:underline"
              >
                ¿Preferís un diseño 100% a medida? Conocé nuestras Piscinas de Hormigón Armado →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <LocalCoverageSection />
    </Layout>
  );
}
