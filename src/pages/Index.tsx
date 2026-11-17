import {
  Hero,
  HomeCapabilities,
  HomeCaseStudies,
  HomeServices,
  LogoBar,
  HomeContact,
  WhoWeServe,
  OtherVerticals,
  WhyTrizen,
  PageMeta,
} from "@/components/marketing";
import { siteConfig } from "@/content/site";

/**
 * Homepage composition (top → bottom):
 * 1. Hero
 * 2. What we do
 * 3. Who we serve
 * 4. Our solutions
 * 5. Industries
 * 6. Our work
 * 7. Other verticals
 * 8. Why Trizen
 * 9. Contact
 */
const Index = () => {
  return (
    <>
      <PageMeta
        title="Trizen | Technology Solutions & AI-led Digital Transformation"
        titleSuffix=""
        path="/"
        description={`${siteConfig.heroHeadline}. ${siteConfig.tagline} ${siteConfig.description}`}
      />
      <Hero />
      <HomeCapabilities />
      <WhoWeServe />
      <HomeServices />
      <LogoBar />
      <section id="our-work" aria-label="Our work">
        <HomeCaseStudies />
      </section>
      <OtherVerticals />
      <WhyTrizen />
      <HomeContact />
    </>
  );
};

export default Index;
