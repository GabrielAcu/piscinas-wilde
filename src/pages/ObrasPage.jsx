import { Layout } from '../components/Layout';
import { SeoHead } from '../components/SeoHead';
import { PageHeader } from '../components/PageHeader';
import { GallerySection } from '../components/GallerySection';
import { LocalCoverageSection } from '../components/LocalCoverageSection';
import { SEO_ROUTES } from '../data/seoRoutes';

const SEO = SEO_ROUTES.find((r) => r.path === '/obras');

export function ObrasPage() {
  return (
    <Layout>
      <SeoHead
        title={SEO.title}
        description={SEO.description}
        keywords={SEO.keywords}
        path="/obras"
        breadcrumbs={[
          { label: 'Inicio', to: '/' },
          { label: 'Obras Realizadas', to: '/obras' },
        ]}
      />

      <PageHeader
        badge="Portfolio real"
        title="Obras Realizadas en Wilde y Zona Sur"
        subtitle="Explorá nuestras construcciones en hormigón armado, instalaciones de fibra, remodelaciones integrales e iluminación LED."
        breadcrumbs={[
          { label: 'Inicio', to: '/' },
          { label: 'Obras Realizadas', to: '/obras' },
        ]}
        ctaText="Pedir presupuesto para mi proyecto"
      />

      <GallerySection />
      <LocalCoverageSection />
    </Layout>
  );
}
