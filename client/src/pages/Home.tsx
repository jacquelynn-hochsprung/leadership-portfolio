import HeroSection from '@/components/HeroSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import CommunitySection from '@/components/CommunitySection';
import CompetenciesSection from '@/components/CompetenciesSection';

import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background font-sans selection:bg-primary/20 selection:text-primary">
      <main className="flex-grow">
        {/* Shared Background Container for Hero, Community, and Competencies */}
        <div className="relative">
          {/* Unified Background Image */}
          <div className="absolute inset-0 z-0">
            <img 
              src="/hero-texture-bg.jpg" 
              alt="Textured Blue Background" 
              className="w-full h-full object-cover object-center"
            />
            {/* Overlay to ensure text readability if needed */}
            <div className="absolute inset-0 bg-white/10 backdrop-blur-[1px]"></div>
          </div>

          {/* Content Sections with transparent backgrounds */}
          <div className="relative z-10">
            <div id="hero"><HeroSection /></div>
            <div id="community"><CommunitySection /></div>
          </div>
        </div>

        <div id="competencies"><CompetenciesSection /></div>
        <div id="testimonials"><TestimonialsSection /></div>
      </main>
      <Footer />
    </div>
  );
}
