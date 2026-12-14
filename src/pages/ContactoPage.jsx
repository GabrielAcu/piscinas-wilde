import { Layout } from '../components/Layout';
import { SeoHead } from '../components/SeoHead';
import { PageHeader } from '../components/PageHeader';
import { ContactSection } from '../components/ContactSection';
import { FaqSection } from '../components/FaqSection';
import { SEO_ROUTES } from '../data/seoRoutes';
import { FAQS } from '../data/siteContent';

const SEO = SEO_ROUTES.find((r) => r.path === '/contacto');

export function ContactoPage() {
  return (
    <Layout>
      <SeoHead
        title={SEO.title}
        description={SEO.description}
        keywords={SEO.keywords}
        path="/contacto"
        breadcrumbs={[
          { label: 'Inicio', to: '/' },
          { label: 'Contacto y Presupuesto', to: '/contacto' },
        ]}
        faqs={FAQS}
      />

      <PageHeader
        badge="Atención personalizada · Sin cargo"
        title="Pedí tu Presupuesto Sin Cargo"
        subtitle="Escribinos por WhatsApp al 11 6976-4506 o completá el formulario rápido. Te asesoramos según las medidas y el terreno de tu casa en Wilde y Zona Sur."
        breadcrumbs={[
          { label: 'Inicio', to: '/' },
          { label: 'Contacto', to: '/contacto' },
        ]}
      />

      <ContactSection />
      <FaqSection />
    </Layout>
  );
}
