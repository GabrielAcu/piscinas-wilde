import { Layout } from '../components/Layout';
import { SeoHead } from '../components/SeoHead';
import { PageHeader } from '../components/PageHeader';
import { ServicesSection } from '../components/ServicesSection';
import { ProcessSection } from '../components/ProcessSection';
import { LocalCoverageSection } from '../components/LocalCoverageSection';
import { SEO_ROUTES } from '../data/seoRoutes';

const SEO = SEO_ROUTES.find((r) => r.path === '/servicios');

export function ServiciosPage() {
  return (
    <Layout>
      <SeoHead
        title={SEO.title}
        description={SEO.description}
        keywords={SEO.keywords}
        path="/servicios"
        breadcrumbs={[
          { label: 'Inicio', to: '/' },
          { label: 'Servicios', to: '/servicios' },
        ]}
        service={{
          name: 'Remodelación, Reparación, Equipamiento y Mantenimiento de Piscinas',
          description: SEO.description,
          serviceType: 'Mantenimiento y reparación de piscinas',
        }}
      />

      <PageHeader
        badge="Reparación · Equipamiento · Puesta a punto"
        title="Servicios Integrales para tu Piscina"
        subtitle="Desde la detección y solución de pérdidas hasta pintura, colocación de venecitas, tableros eléctricos, bombas, filtros y limpieza profunda."
        breadcrumbs={[
          { label: 'Inicio', to: '/' },
          { label: 'Servicios', to: '/servicios' },
        ]}
        ctaText="Consultar por un servicio"
        ctaMessage="Hola Piscinas Wilde! Quiero consultar por servicios de reparación, equipamiento o mantenimiento para mi piscina."
      />

      <ServicesSection />
      <ProcessSection />
      <LocalCoverageSection />
    </Layout>
  );
}
