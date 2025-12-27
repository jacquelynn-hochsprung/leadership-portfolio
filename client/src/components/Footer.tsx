import { Linkedin, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] text-slate-400 py-16 border-t border-white/10">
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
                <a href="https://jacquelynnhochsprungprofile.manus.space" className="hover:text-teal-400 transition-colors flex items-center gap-2">
                  <span>🏠</span> Hub Site
                </a>
              </li>
              <li>
                <a href="https://workportfoliojhochsprung.manus.space" className="hover:text-teal-400 transition-colors flex items-center gap-2">
                  <span>💼</span> Technical Portfolio
                </a>
              </li>
              <li>
                <span className="text-white flex items-center gap-2">
                  <span>👥</span> Leadership Portfolio (Current)
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold font-serif mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="mailto:jfm1124@gmail.com" className="hover:text-white transition-colors">
                  jfm1124@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+19524840945" className="hover:text-white transition-colors">
                  (952) 484-0945
                </a>
              </li>
              <li>
                <span className="text-slate-500">Minneapolis, MN</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/5 text-center text-sm text-slate-600">
          <p>&copy; 2025 Jacquelynn Hochsprung. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
