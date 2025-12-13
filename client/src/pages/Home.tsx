import HeroSection from '@/components/HeroSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import CommunitySection from '@/components/CommunitySection';
import CompetenciesSection from '@/components/CompetenciesSection';
import ExperienceSection from '@/components/ExperienceSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background font-sans selection:bg-primary/20 selection:text-primary">
      <main className="flex-grow">
        <HeroSection />
        <CompetenciesSection />
        <ExperienceSection />
        <TestimonialsSection />
        <CommunitySection />
      </main>
      <Footer />
    </div>
  );
}
