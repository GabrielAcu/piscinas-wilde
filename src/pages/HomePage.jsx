import { Layout } from '../components/Layout';
import { SeoHead } from '../components/SeoHead';
import { HeroSection } from '../components/HeroSection';
import { PoolTypesSection } from '../components/PoolTypesSection';
import { ServicesSection } from '../components/ServicesSection';
import { ProcessSection } from '../components/ProcessSection';
import { GallerySection } from '../components/GallerySection';
import { LocalCoverageSection } from '../components/LocalCoverageSection';
import { FaqSection } from '../components/FaqSection';
import { ContactSection } from '../components/ContactSection';
import { SEO_ROUTES } from '../data/seoRoutes';
import { FAQS } from '../data/siteContent';

const HOME_SEO = SEO_ROUTES.find((r) => r.path === '/');

export function HomePage() {
  return (
    <Layout>
      <SeoHead
        title={HOME_SEO.title}
        description={HOME_SEO.description}
        keywords={HOME_SEO.keywords}
        path="/"
        faqs={FAQS}
      />
      <HeroSection />
      <PoolTypesSection />
      <ServicesSection />
      <ProcessSection />
      <GallerySection />
      <LocalCoverageSection />
      <FaqSection />
      <ContactSection />
    </Layout>
  );
}
