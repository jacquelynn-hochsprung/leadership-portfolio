import { useState, useEffect } from 'react';
import { Menu, X, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen
          ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container flex items-center justify-between">
        {/* Logo / Name */}
        <div 
          className={`font-serif font-bold text-xl md:text-2xl cursor-pointer transition-colors ${isScrolled || isMobileMenuOpen ? 'text-slate-900' : 'text-white'}`}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          JH<span className="text-teal-600">.</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {['Community', 'Competencies'].map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item.toLowerCase())}
              className={`text-sm font-medium transition-colors hover:text-teal-600 ${isScrolled ? 'text-slate-600' : 'text-white/90 hover:text-white'}`}
            >
              {item}
            </button>
          ))}
          <div className="h-4 w-px bg-slate-300 mx-2" />
          <div className="flex items-center gap-4">
            <a href="https://linkedin.com/in/jacquelynn-hochsprung" target="_blank" rel="noopener noreferrer" className={`transition-colors hover:text-teal-600 ${isScrolled ? 'text-slate-500' : 'text-white/80 hover:text-white'}`}>
              <Linkedin className="h-5 w-5" />
            </a>
            <a href="mailto:jfm1124@gmail.com" className={`transition-colors hover:text-teal-600 ${isScrolled ? 'text-slate-500' : 'text-white/80 hover:text-white'}`}>
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className={`md:hidden p-2 transition-colors ${isScrolled || isMobileMenuOpen ? 'text-slate-700' : 'text-white'}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="container py-6 flex flex-col gap-4">
              {['Community', 'Competencies'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-left text-lg font-medium text-slate-700 hover:text-teal-600 py-2"
                >
                  {item}
                </button>
              ))}
              <div className="h-px w-full bg-slate-100 my-2" />
              <div className="flex items-center gap-6 pt-2">
                <a href="https://linkedin.com/in/jacquelynn-hochsprung" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-slate-600 hover:text-teal-600">
                  <Linkedin className="h-5 w-5" />
                  <span className="text-sm font-medium">LinkedIn</span>
                </a>
                <a href="mailto:jfm1124@gmail.com" className="flex items-center gap-2 text-slate-600 hover:text-teal-600">
                  <Mail className="h-5 w-5" />
                  <span className="text-sm font-medium">Email</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
