import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import CountUp from './CountUp';
import { 
  Lightbulb, 
  TrendingUp, 
  GitBranch, 
  Users, 
  Download,
  ArrowRight,
  ChevronUp,
  ChevronDown
} from 'lucide-react';

const frameworks = [
  {
    id: 'design',
    title: 'Design',
    icon: Lightbulb,
    color: 'text-white',
    bg: 'bg-gradient-to-br from-purple-700 via-fuchsia-600 to-pink-500 border-fuchsia-400/50 hover:from-purple-800 hover:via-fuchsia-700 hover:to-pink-600',
    iconBg: 'bg-white/20',
    description: 'Human-centered innovation championing user-centered design thinking. Prioritizing real-world challenges to achieve 70+ NPS scores and 92% adoption rates.'
  },
  {
    id: 'product',
    title: 'Product',
    icon: TrendingUp,
    color: 'text-white',
    bg: 'bg-[#1d4ed8] border-blue-500/50 hover:bg-[#1e40af]',
    iconBg: 'bg-white/20',
    description: 'Strategic product vision translating ambitious innovation into practical roadmaps. Driving $32M+ in business impact with 188% peak ROI.'
  },
  {
    id: 'dev',
    title: 'Development',
    icon: GitBranch,
    color: 'text-slate-900',
    bg: 'bg-[#bfdbfe] border-blue-300 shadow-lg shadow-blue-900/20 hover:bg-[#93c5fd] hover:shadow-blue-900/30',
    iconBg: 'bg-white/40',
    description: 'Cross-functional orchestration bringing engineering, design, and business teams together. Balancing empathy with precision across diverse ecosystems.'
  }
];

export default function CommunitySection() {
  const [activeTab, setActiveTab] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);

  return (    <section className="pt-32 pb-24 relative overflow-hidden bg-transparent text-white">
      <div className="container relative z-10">
        <div className="grid lg:grid-cols-1 gap-16 items-center mb-20">
          
          {/* Left: Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-100 text-sm font-medium backdrop-blur-sm">
              <Users className="h-4 w-4" />
              Founded 2025
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold leading-tight font-serif text-white drop-shadow-lg">
              Digital Product Innovation <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-300 via-blue-300 to-sky-200 drop-shadow-none">
                Community of Practice
              </span>
            </h2>
            
            <p className="text-lg text-white/90 leading-relaxed drop-shadow-md font-medium">
              Enterprise-wide community driving AI-ready ways of working, developer-first culture, and measurable efficiency gains through visionary thinking and pragmatic execution.
            </p>

            <div className="grid grid-cols-3 gap-4 pt-4">
              {[
                { label: 'Faster Integrations', value: 75 },
                { label: 'Operational Efficiency', value: 25 },
                { label: 'Portfolio Alignment', value: 100 }
              ].map((stat, i) => (
                <div key={i} className="p-4 rounded-xl bg-black/20 border border-white/10 backdrop-blur-md shadow-lg hover:bg-black/30 transition-colors">
                  <div className="text-4xl font-bold font-serif mb-1 drop-shadow-md">
                    <CountUp 
                      end={stat.value} 
                      suffix="%" 
                      className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-300 via-blue-300 to-sky-200"
                    />
                  </div>
                  <div className="text-xs text-white/80 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-6 rounded-xl bg-[#eff6ff] backdrop-blur-md border border-slate-300 shadow-xl">
              <div className="mb-6">
                <h3 className="text-3xl font-bold font-serif mb-2 text-transparent bg-clip-text bg-gradient-to-r from-purple-700 via-blue-600 to-teal-500 drop-shadow-sm">
                  The 3-Legged Stool Framework
                </h3>
                <p className="text-slate-800 text-base font-medium">
                  A holistic framework for sustainable digital product innovation.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <motion.div 
                      whileHover={{ y: -4, backgroundColor: 'rgba(30, 41, 59, 1)' }}
                      transition={{ duration: 0.2 }}
                      className="p-4 rounded-lg bg-slate-900 border border-slate-800 cursor-default shadow-sm hover:shadow-md hover:border-slate-700"
                    >
                      <h4 className="text-lg font-bold font-serif text-white mb-2 flex items-center gap-2">
                        <Lightbulb className="h-5 w-5 text-fuchsia-400" /> Design (Desirability)
                      </h4>
                      <p className="text-slate-300 text-sm leading-relaxed">
                        Focuses on human needs and user experience. It ensures we are solving the right problems for the right people, driving adoption and satisfaction.
                      </p>
                    </motion.div>
                  </div>
                  <div>
                    <motion.div 
                      whileHover={{ y: -4, backgroundColor: 'rgba(30, 41, 59, 1)' }}
                      transition={{ duration: 0.2 }}
                      className="p-4 rounded-lg bg-slate-900 border border-slate-800 cursor-default shadow-sm hover:shadow-md hover:border-slate-700"
                    >
                      <h4 className="text-lg font-bold font-serif text-white mb-2 flex items-center gap-2">
                        <TrendingUp className="h-5 w-5 text-blue-500" /> Product (Viability)
                      </h4>
                      <p className="text-slate-300 text-sm leading-relaxed">
                        Aligns innovation with business goals. It ensures that what we build creates sustainable value, generates ROI, and fits within the strategic roadmap.
                      </p>
                    </motion.div>
                  </div>
                  <div>
                    <motion.div 
                      whileHover={{ y: -4, backgroundColor: 'rgba(30, 41, 59, 1)' }}
                      transition={{ duration: 0.2 }}
                      className="p-4 rounded-lg bg-slate-900 border border-slate-800 cursor-default shadow-sm hover:shadow-md hover:border-slate-700"
                    >
                      <h4 className="text-lg font-bold font-serif text-white mb-2 flex items-center gap-2">
                        <GitBranch className="h-5 w-5 text-blue-300" /> Development (Feasibility)
                      </h4>
                      <p className="text-slate-300 text-sm leading-relaxed">
                        Grounds ideas in technical reality. It ensures that solutions are scalable, secure, and maintainable within the enterprise ecosystem.
                      </p>
                    </motion.div>
                  </div>
                </div>
                <div className="relative rounded-xl overflow-hidden border border-white/20 bg-black/5 shadow-inner">
                  <img 
                    src="/three-legged-stool-v2.png" 
                    alt="Three-Legged Stool Diagram" 
                    className="w-full h-full object-cover opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent p-6 flex items-end">
                    <p className="text-white/90 text-sm italic font-medium">
                      "Innovation requires all three legs to stand. If one is missing, the stool falls."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Video/Visual - Removed as it is redundant with the detailed view */}
          <div className="hidden lg:block relative aspect-square max-w-md mx-auto lg:ml-auto opacity-0 pointer-events-none">
             {/* Placeholder to maintain grid layout if needed, or we can adjust the grid cols */}
          </div>
        </div>

        {/* Interactive Framework Tabs */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {frameworks.map((item, idx) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`p-6 rounded-xl border transition-all cursor-pointer shadow-lg backdrop-blur-md ${item.bg}`}
              onClick={() => setActiveTab(idx)}
            >
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${item.iconBg} ${item.id === 'dev' ? 'text-slate-900 border-slate-900/20' : 'text-white border-white/10'}`}>
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className={`text-xl font-bold mb-3 font-serif drop-shadow-md ${item.id === 'dev' ? 'text-slate-900' : 'text-white'}`}>{item.title}</h3>
              <p className={`text-sm leading-relaxed font-medium ${item.id === 'dev' ? 'text-slate-700' : 'text-white/90'}`}>
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Resources / Downloads */}
        <div className="bg-black/30 backdrop-blur-md rounded-2xl p-8 md:p-12 border border-white/10 shadow-xl">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-2 text-white font-serif drop-shadow-md">Change Leadership Resources</h3>
              <p className="text-white/90 max-w-xl font-medium">
                Tools and guides developed to support the Digital Transformation Office reorganization and maintain innovation velocity.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a href="/Jacquelynn_Hochsprung_Resume.pdf" download="Jacquelynn_Hochsprung_Resume.pdf">
                <Button variant="outline" className="bg-transparent border-white/40 text-white hover:bg-white/10 hover:text-white hover:border-white">
                  <Download className="mr-2 h-4 w-4" />
                  Download Resume
                </Button>
              </a>
              <a href="/Digital_Product_Innovation_CoP_Implementation_Guide.pdf" download="Digital_Product_Innovation_CoP_Implementation_Guide.pdf">
                <Button className="bg-[#e3cee8] hover:bg-[#d6bcdb] text-[#080808] border-none">
                  <Download className="mr-2 h-4 w-4" />
                  Implementation Plan
                </Button>
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
