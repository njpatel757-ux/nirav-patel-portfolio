import SEO from '../components/common/SEO';
import ScrollReveal from '../components/common/ScrollReveal';
import Hero from '../components/home/Hero';
import GlobalClients from '../components/home/GlobalClients';
import TechMastery from '../components/home/TechMastery';
import WebApp3DShowcase from '../components/home/WebApp3DShowcase';
import AIIntegration from '../components/home/AIIntegration';
import FeaturedProjects from '../components/home/FeaturedProjects';
import ProcessTimeline from '../components/home/ProcessTimeline';
import WhyChooseMe from '../components/home/WhyChooseMe';
import Testimonials from '../components/home/Testimonials';
import PricingPackages from '../components/home/PricingPackages';
import CTA from '../components/home/CTA';

const Home = () => {
  return (
    <div className="bg-[#090C15]">
      <SEO
        title="Nirav Patel - Full Stack Developer | React & Node.js Expert"
        description="Experienced Full Stack Developer with 4+ years specializing in React, Node.js, and modern web technologies. Building scalable web applications for businesses."
      />
      <Hero />
      <ScrollReveal>
        <GlobalClients />
      </ScrollReveal>
      <ScrollReveal>
        <TechMastery />
      </ScrollReveal>
      <ScrollReveal>
        <WebApp3DShowcase />
      </ScrollReveal>
      <ScrollReveal>
        <AIIntegration />
      </ScrollReveal>
      <ScrollReveal>
        <FeaturedProjects />
      </ScrollReveal>
      <ScrollReveal>
        <ProcessTimeline />
      </ScrollReveal>
      <ScrollReveal>
        <WhyChooseMe />
      </ScrollReveal>
      <ScrollReveal>
        <Testimonials />
      </ScrollReveal>
      <ScrollReveal>
        <PricingPackages />
      </ScrollReveal>
      <ScrollReveal>
        <CTA />
      </ScrollReveal>
    </div>
  );
};

export default Home;
