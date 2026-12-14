import { Link } from 'react-router-dom';
import { CheckCircle2, MessageCircle, Ruler, ShieldCheck, Sparkles, Waves } from 'lucide-react';
import { Layout } from '../components/Layout';
import { SeoHead } from '../components/SeoHead';
import { PageHeader } from '../components/PageHeader';
import { ProcessSection } from '../components/ProcessSection';
import { LocalCoverageSection } from '../components/LocalCoverageSection';
import { SEO_ROUTES } from '../data/seoRoutes';
import { getWhatsAppUrl } from '../config/brand';

const SEO = SEO_ROUTES.find((r) => r.path === '/piscinas-hormigon');

const HORMIGON_FEATURES = [
  {
    icon: Ruler,
    title: 'Diseño y medidas 100% a medida',
    desc: 'Adaptamos la forma, profundidad y escaleras a las medidas exactas de tu patio o jardín, incluso en lotes angostos o PH con acceso por pasillo.',
  },
  {
    icon: ShieldCheck,
    title: 'Estructura de hormigón armado',
    desc: 'Armadura de hierro calculada, hormigón elaborado de alta resistencia e impermeabilización integral para una piscina definitiva para toda la vida.',
  },
  {
    icon: Waves,
    title: 'Playa húmeda, cascadas y desborde',
    desc: 'Sumá playa húmeda para reposeras, banco de hidromasaje, cascada de acero o revestimiento en piedra y luces LED subacuáticas.',
  },
  {
    icon: Sparkles,
    title: 'Terminaciones de primer nivel',
    desc: 'Revestimiento en venecitas o pintura especializada, solárium con losetas atérmicas antideslizantes y sala de máquinas ordenada.',
  },
];

const HORMIGON_FAQS = [
  {
    q: '¿Cuánto tarda la construcción de una piscina de hormigón armado?',
    a: 'Dependiendo del tamaño y terminaciones (como playa húmeda o venecitas), una obra tradicional demanda entre 3 y 6 semanas desde la excavación hasta la puesta en marcha.',
  },
  {
    q: '¿Se puede construir en patios chicos o PH sin acceso para camiones?',
    a: 'Sí. A diferencia de los cascos enteros de fibra que requieren paso libre o grúa, la piscina de hormigón se ejecuta por etapas directamente en el lugar.',
  },
  {
    q: '¿Incluye el equipo de filtrado y la prueba de pérdidas?',
    a: 'Sí, entregamos la piscina llave en mano con cañerías, skimmers, retornos, bomba, filtro, tablero eléctrico reglamentario y prueba hidráulica de estanqueidad.',
  },
];

export function HormigonPage() {
  return (
    <Layout>
      <SeoHead
        title={SEO.title}
        description={SEO.description}
        keywords={SEO.keywords}
        path="/piscinas-hormigon"
        image="/images/hormigon-pool.jpg"
        breadcrumbs={[
          { label: 'Inicio', to: '/' },
          { label: 'Piscinas de Hormigón', to: '/piscinas-hormigon' },
        ]}
        service={{
          name: 'Construcción de Piscinas de Hormigón Armado',
          description: SEO.description,
          serviceType: 'Construcción de piscinas de hormigón',
        }}
        faqs={HORMIGON_FAQS}
      />

      <PageHeader
        badge="Obra tradicional · A medida"
        title="Piscinas de Hormigón Armado en Wilde y Zona Sur"
        subtitle="Construcción integral desde cero, diseñada según tu terreno y pensada para durar décadas sin filtraciones. Ideal para sumar playa húmeda, venecitas y cascadas."
        breadcrumbs={[
          { label: 'Inicio', to: '/' },
          { label: 'Piscinas de Hormigón', to: '/piscinas-hormigon' },
        ]}
        ctaText="Cotizar piscina de hormigón"
        ctaMessage="Hola Piscinas Wilde! Quiero pedir un presupuesto sin cargo para construir una piscina de hormigón armado."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <img
                src="/images/hormigon-pool.jpg"
                alt="Piscina de hormigón armado con playa húmeda y venecitas en Zona Sur"
                className="w-full rounded-3xl object-cover shadow-water"
              />
            </div>

            <div className="lg:col-span-6">
              <span className="inline-block rounded-full bg-sky-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-ocean">
                Valorizá tu propiedad
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-brand-navy">
                ¿Por qué elegir hormigón armado?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Una piscina de hormigón es una inversión definitiva en tu casa. Permite aprovechar
                cada centímetro del patio, diseñar profundidades progresivas seguras para chicos y
                adultos, y elegir terminaciones duraderas.
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {HORMIGON_FEATURES.map(({ icon: Icon, title, desc }) => (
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

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={getWhatsAppUrl(
                    'Hola Piscinas Wilde! Quiero asesoramiento y presupuesto para una piscina de hormigón.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3.5 text-sm font-bold text-white shadow transition hover:bg-emerald-600"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Pedir visita técnica sin cargo</span>
                </a>
                <Link
                  to="/piscinas-fibra"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-3.5 text-sm font-bold text-brand-navy hover:border-brand-ocean"
                >
                  Comparar con Piscinas de Fibra
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProcessSection />

      <section className="bg-brand-sand py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-display text-2xl font-extrabold text-brand-navy sm:text-3xl">
            Dudas frecuentes sobre piscinas de hormigón
          </h2>
          <div className="mt-8 space-y-4">
            {HORMIGON_FAQS.map((item) => (
              <div key={item.q} className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="flex items-start gap-2.5 font-display text-base font-bold text-brand-navy">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-ocean" />
                  <span>{item.q}</span>
                </h3>
                <p className="mt-2 pl-7 text-sm leading-relaxed text-slate-600">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <LocalCoverageSection />
    </Layout>
  );
}
