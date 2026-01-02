import { useEffect, useState } from 'react';
import FeatureCards from '../components/landing/FeatureCards/FeatureCards';
import PlasmaWaveV2 from '../components/landing/PlasmaWave/PlasmaWaveV2';
import Footer from '../components/landing/Footer/Footer';
import Hero from '../components/landing/Hero/Hero';
import AIAgentHero from '../components/landing/Hero/AIAgentHero';
import FeaturesSection from '../components/landing/FeaturesSection/FeaturesSection';
import Navbar from '../components/landing/Navbar/Navbar';
import CTASection from '../components/landing/CTASection/CTASection';
import AntigravityGrid from '../components/landing/BentoFeatures/AntigravityGrid';
import ArchSection from '../components/landing/ArchSection/ArchSection';
import heroImage from '../assets/common/hero.webp';

const LandingPage = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const checkIsMobile = () => setIsMobile(window.innerWidth <= 768);
    checkIsMobile();

    window.addEventListener('resize', checkIsMobile);
    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);

  return (
    <section className="landing-wrapper">
      <title>skyneski</title>

      <Navbar />

      <div className="hero-section">
        {isMobile && (
          <div className="mobile-hero-background-container">
            <img src={heroImage} alt="Hero background" className="mobile-hero-background-image" />
          </div>
        )}

        <PlasmaWaveV2 yOffset={0} xOffset={40} rotationDeg={-45} />

        <Hero />
      </div>

      <FeaturesSection />
      <AntigravityGrid />
      <ArchSection />
      <FeatureCards />
      <CTASection />
      <AIAgentHero />
      <Footer />

    </section>
  );
};

export default LandingPage;
