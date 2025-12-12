import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Star, Quote, ChevronLeft, ChevronRight, Download } from 'lucide-react';
import { testimonials } from '@/data/testimonials';
import { motion, AnimatePresence } from 'framer-motion';

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setIsAutoPlaying(false);
  };

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute -left-20 top-40 w-64 h-64 bg-blue-50 rounded-full blur-3xl opacity-60" />
      
      <div className="container relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge className="mb-4 bg-blue-100 text-primary hover:bg-blue-200 border-none">Endorsements</Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
            Trusted by Industry Leaders
          </h2>
          <p className="text-xl text-muted-foreground">
            Recognition from executives, peers, and teams across Mayo Clinic and Microsoft.
          </p>
        </div>

        <div className="max-w-5xl mx-auto relative">
          {/* Navigation Buttons */}
          <button 
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 z-20 p-3 rounded-full bg-white border border-border shadow-lg hover:scale-110 transition-transform text-muted-foreground hover:text-primary"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          
          <button 
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 z-20 p-3 rounded-full bg-white border border-border shadow-lg hover:scale-110 transition-transform text-muted-foreground hover:text-primary"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* Main Card */}
          <div className="relative min-h-[400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
              >
                <Card className="border-none shadow-2xl bg-white overflow-hidden relative">
                  <div className="absolute top-0 left-0 w-2 h-full bg-primary" />
                  <CardContent className="p-8 md:p-12">
                    <div className="grid md:grid-cols-[1fr_2fr] gap-8 md:gap-12 items-center">
                      
                      {/* Left: Profile Info */}
                      <div className="text-center md:text-left space-y-4">
                        <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto md:mx-0 mb-4">
                          <Quote className="h-8 w-8 text-primary" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-foreground">{testimonials[currentIndex].name}</h3>
                          <p className="text-primary font-medium">{testimonials[currentIndex].role}</p>
                          <p className="text-sm text-muted-foreground">{testimonials[currentIndex].company}</p>
                        </div>
                        
                        {testimonials[currentIndex].hasLetter && (
                          <Button variant="outline" size="sm" className="mt-4 w-full md:w-auto">
                            <Download className="mr-2 h-4 w-4" />
                            Full Letter
                          </Button>
                        )}
                      </div>

                      {/* Right: Quote */}
                      <div className="relative">
                        <div className="text-2xl md:text-3xl leading-relaxed font-medium text-foreground/90 italic">
                          "{testimonials[currentIndex].quote}"
                        </div>
                        <div className="flex gap-1 mt-6">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                      </div>

                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setCurrentIndex(idx);
                  setIsAutoPlaying(false);
                }}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === currentIndex ? 'w-8 bg-primary' : 'w-2 bg-border hover:bg-primary/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Badge({ children, className }: { children: React.ReactNode, className?: string }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${className}`}>
      {children}
    </span>
  );
}
