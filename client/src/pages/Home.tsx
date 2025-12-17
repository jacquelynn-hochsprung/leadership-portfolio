import HeroSection from '@/components/HeroSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import CommunitySection from '@/components/CommunitySection';
import CompetenciesSection from '@/components/CompetenciesSection';

import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background font-sans selection:bg-primary/20 selection:text-primary">
      <main className="flex-grow">
        {/* Hero Section with Silver Background */}
        <div id="hero" className="relative">
          <div className="absolute inset-0 z-0">
            <img 
              src="/hero-silver-bg.png" 
              alt="Silver Texture Background" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-white/10"></div>
          </div>
          <div className="relative z-10">
            <HeroSection />
          </div>
        </div>

        {/* Community Section with Video Background */}
        <div id="community" className="relative">
          <div className="absolute inset-0 z-0">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            >
              <source src="/community-bg.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]"></div>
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
