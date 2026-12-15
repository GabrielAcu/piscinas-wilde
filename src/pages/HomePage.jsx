import { Layout } from '../components/Layout';
import { SeoHead } from '../components/SeoHead';
import { HeroSection } from '../components/HeroSection';
import { StoriesShowcase } from '../components/StoriesShowcase';
import { PoolBuilderSection } from '../components/PoolBuilderSection';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { GallerySection } from '../components/GallerySection';
import { PoolTypesSection } from '../components/PoolTypesSection';
import { ServicesSection } from '../components/ServicesSection';
import { LocalCoverageSection } from '../components/LocalCoverageSection';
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
      <StoriesShowcase />
      <PoolBuilderSection />
      <BeforeAfterSlider />
      <GallerySection />
      <PoolTypesSection />
      <ServicesSection />
      <LocalCoverageSection />
      <ContactSection />
    </Layout>
  );
}
