import HeroSection from '@/components/HeroSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import CommunitySection from '@/components/CommunitySection';
import CompetenciesSection from '@/components/CompetenciesSection';

import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background font-sans selection:bg-primary/20 selection:text-primary">
      <main className="flex-grow">
        {/* Hero Section with Light Abstract Background */}
        <div id="hero" className="relative">
          <div className="absolute inset-0 z-0">
            <img 
              src="/hero-light-bg.png" 
              alt="Light Abstract Background" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-white/30"></div>
          </div>
          <div className="relative z-10">
            <HeroSection />
          </div>
        </div>

        {/* Community Section with Dark Blue Wave Background */}
        <div id="community" className="relative">
          <div className="absolute inset-0 z-0">
            <img 
              src="/community-dark-bg.png" 
              alt="Dark Blue Wave Background" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px]"></div>
          </div>
          <div className="relative z-10">
            <CommunitySection />
          </div>
        </div>

        <div id="competencies"><CompetenciesSection /></div>
        <div id="testimonials"><TestimonialsSection /></div>
      </main>
      <Footer />
    </div>
  );
}
