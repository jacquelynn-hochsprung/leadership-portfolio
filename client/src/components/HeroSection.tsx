import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Linkedin,
  Mail,
  Phone,
  ArrowRight,
  Download,
  TrendingUp,
  Users,
  Zap
} from 'lucide-react';
import { useEffect, useState } from 'react';

// Animated Counter Component
const AnimatedCounter = ({ value, suffix = "", duration = 2 }: { value: string, suffix?: string, duration?: number }) => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let start = 0;
    const end = parseInt(value.replace(/[^0-9]/g, ''));
    if (start === end) return;

    let totalMilSec = duration * 1000;
    let incrementTime = (totalMilSec / end) * 10;

    let timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) clearInterval(timer);
    }, incrementTime);
    
    return () => clearInterval(timer);
  }, [value, duration]);

  return <span>{count}{suffix}</span>;
};

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-gradient-to-b from-white via-gray-50 to-white text-foreground overflow-hidden pt-24 md:pt-32 pb-20">
      {/* Abstract Background Elements - Swiss Style Geometry */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-50/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-teal-50/50 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4" />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'linear-gradient(#0078D4 1px, transparent 1px), linear-gradient(90deg, #0078D4 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20 items-center">
          
          {/* LEFT SIDE - Content */}
          <div className="order-2 lg:order-1 space-y-8">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge variant="secondary" className="bg-blue-50 text-primary hover:bg-blue-100 px-4 py-2 text-sm font-medium border-blue-100">
                <span className="mr-2">🏆</span> 
                NEW 2025 Mayo Clinic AI Leadership Certified
              </Badge>
            </motion.div>

            {/* Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.1] mb-6 font-serif">
                AI Transformation & <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-teal-500">
                  Product Leader
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-xl">
                Orchestrating zero-to-one innovation. Unifying enterprise systems. Delivering measurable impact in mission-critical healthcare environments.
              </p>
            </motion.div>

            {/* Key Metrics - Animated */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-3 gap-6 py-6 border-y border-border/50"
            >
              <div>
                <div className="text-3xl md:text-4xl font-black text-primary mb-1">
                  $<AnimatedCounter value="32" suffix="M" />
                </div>
                <div className="text-sm font-medium text-muted-foreground">Portfolio Value</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-black text-primary mb-1">
                  <AnimatedCounter value="188" suffix="%" />
                </div>
                <div className="text-sm font-medium text-muted-foreground">ROI Delivered</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-black text-primary mb-1">
                  <AnimatedCounter value="70" suffix="k+" />
                </div>
                <div className="text-sm font-medium text-muted-foreground">Users Impacted</div>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <Button size="lg" className="h-14 px-8 text-lg font-semibold shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all font-serif" onClick={() => window.location.href = 'https://jacquelynnhochsprungprofile.manus.space'}>
                View Portfolio
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-semibold border-2 hover:bg-secondary/50 font-serif">
                Download Resume
                <Download className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>

            {/* Navigation Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex flex-col gap-6"
            >
              <div className="flex gap-6 text-sm font-medium text-muted-foreground">
                <button onClick={() => document.getElementById('community')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-primary transition-colors">
                  Community
                </button>
                <button onClick={() => document.getElementById('competencies')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-primary transition-colors">
                  Competencies
                </button>
                <button onClick={() => document.getElementById('testimonials')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-primary transition-colors">
                  Testimonials
                </button>
              </div>

              <div className="flex gap-6 text-muted-foreground">
                <a href="https://linkedin.com/in/jacquelynn-hochsprung" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  <Linkedin className="h-6 w-6" />
                </a>
                <a href="mailto:jfm1124@gmail.com" className="hover:text-primary transition-colors">
                  <Mail className="h-6 w-6" />
                </a>
                <a href="tel:952-494-0945" className="hover:text-primary transition-colors">
                  <Phone className="h-6 w-6" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* RIGHT SIDE - Profile Image */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end relative mb-12 lg:mb-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative z-10"
            >
              <div className="relative w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] md:w-[500px] md:h-[500px]">
                {/* Decorative Circle behind */}
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-100 to-teal-50 rounded-full transform -rotate-6 scale-105" />
                
                {/* Image Container */}
                <div className="absolute inset-0 rounded-full overflow-hidden border-[6px] md:border-[8px] border-white shadow-2xl">
                  <img 
                    src="/profile-photo.jpg" 
                    alt="Jacquelynn Hochsprung" 
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Floating Cards */}
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -left-8 sm:-left-12 top-[15%] bg-white p-3 sm:p-4 rounded-xl shadow-xl border border-border/50 max-w-[130px] sm:max-w-[180px] z-20"
                >
                  <div className="flex items-center gap-2 sm:gap-3 mb-1 sm:mb-2">
                    <div className="p-1.5 sm:p-2 bg-blue-100 rounded-lg text-primary">
                      <Zap className="h-4 w-4 sm:h-5 sm:w-5" />
                    </div>
                    <span className="font-bold text-xs sm:text-sm">Innovation</span>
                  </div>
                  <p className="text-[10px] sm:text-xs text-muted-foreground leading-tight">Driving AI adoption across enterprise</p>
                </motion.div>

                <motion.div 
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute -right-8 sm:-right-12 bottom-[15%] bg-white p-3 sm:p-4 rounded-xl shadow-xl border border-border/50 max-w-[130px] sm:max-w-[180px] z-20"
                >
                  <div className="flex items-center gap-2 sm:gap-3 mb-1 sm:mb-2">
                    <div className="p-1.5 sm:p-2 bg-teal-100 rounded-lg text-teal-600">
                      <Users className="h-4 w-4 sm:h-5 sm:w-5" />
                    </div>
                    <span className="font-bold text-xs sm:text-sm">Leadership</span>
                  </div>
                  <p className="text-[10px] sm:text-xs text-muted-foreground leading-tight">Empowering cross-functional teams</p>
                </motion.div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
