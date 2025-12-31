import { Linkedin, Mail, Phone, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0F172A] text-slate-400 py-16 border-t border-white/10 relative">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-2">
            <h3 className="text-white text-xl font-bold font-serif mb-4">Jacquelynn Hochsprung</h3>
            <p className="max-w-sm leading-relaxed mb-6">
              Principal Product Manager specializing in AI transformation, enterprise platform leadership, and building developer-first cultures.
            </p>
            <div className="flex gap-4">
              <a href="https://linkedin.com/in/jacquelynn-hochsprung" className="p-2 bg-white/5 rounded-full hover:bg-white/10 hover:text-white transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="mailto:jfm1124@gmail.com" className="p-2 bg-white/5 rounded-full hover:bg-white/10 hover:text-white transition-colors">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold font-serif mb-4">Portfolio Network</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="https://jacquelynnhochsprungprofile.manus.space" className="group flex items-center gap-2 hover:text-teal-400 transition-colors">
                  <span>🏠</span> 
                  <span className="relative">
                    Hub Site
                    <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-teal-400 transition-all duration-300 group-hover:w-full"></span>
                  </span>
                </a>
              </li>
              <li>
                <a href="https://workportfoliojhochsprung.manus.space" className="group flex items-center gap-2 hover:text-teal-400 transition-colors">
                  <span>💼</span>
                  <span className="relative">
                    Technical Portfolio
                    <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-teal-400 transition-all duration-300 group-hover:w-full"></span>
                  </span>
                </a>
              </li>
              <li>
                <span className="text-white flex items-center gap-2">
                  <span>👥</span> Leadership Portfolio (Current)
                </span>
              </li>
              <li className="pt-2 mt-2 border-t border-white/10">
                <a href="/Jacquelynn_Hochsprung_Resume.pdf" download="Jacquelynn_Hochsprung_Resume.pdf" className="group flex items-center gap-2 text-teal-400 hover:text-teal-300 transition-colors">
                  <span>📄</span>
                  <span className="relative font-medium">
                    Download Resume
                    <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-teal-300 transition-all duration-300 group-hover:w-full"></span>
                  </span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold font-serif mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="mailto:jfm1124@gmail.com" className="group inline-block hover:text-white transition-colors">
                  <span className="relative">
                    jfm1124@gmail.com
                    <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
                  </span>
                </a>
              </li>
              <li>
                <a href="tel:+19524840945" className="group inline-block hover:text-white transition-colors">
                  <span className="relative">
                    (952) 484-0945
                    <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
                  </span>
                </a>
              </li>
              <li>
                <span className="text-slate-500">Minneapolis, MN</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-600">
          <p>&copy; 2025 Jacquelynn Hochsprung. All rights reserved.</p>
          
          <button 
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all group"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-1" />
          </button>
        </div>
      </div>
    </footer>
  );
}
