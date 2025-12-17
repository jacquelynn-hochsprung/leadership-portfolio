import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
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
    color: 'text-yellow-400',
    bg: 'bg-yellow-400/10',
    description: 'Human-centered innovation championing user-centered design thinking. Prioritizing real-world challenges to achieve 70+ NPS scores and 92% adoption rates.'
  },
  {
    id: 'product',
    title: 'Product',
    icon: TrendingUp,
    color: 'text-blue-400',
    bg: 'bg-blue-400/10',
    description: 'Strategic product vision translating ambitious innovation into practical roadmaps. Driving $32M+ in business impact with 188% peak ROI.'
  },
  {
    id: 'dev',
    title: 'Development',
    icon: GitBranch,
    color: 'text-green-400',
    bg: 'bg-green-400/10',
    description: 'Cross-functional orchestration bringing engineering, design, and business teams together. Balancing empathy with precision across diverse ecosystems.'
  }
];

export default function CommunitySection() {
  const [activeTab, setActiveTab] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section className="pt-0 pb-24 relative overflow-hidden bg-transparent text-white">
      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          
          {/* Left: Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-100 text-sm font-medium backdrop-blur-sm">
              <Users className="h-4 w-4" />
              Founded 2025
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold leading-tight font-serif text-white drop-shadow-lg">
              Digital Product Innovation <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-200 to-blue-200 drop-shadow-none">
                Community of Practice
              </span>
            </h2>
            
            <p className="text-lg text-white/90 leading-relaxed drop-shadow-md font-medium">
              Enterprise-wide community driving AI-ready ways of working, developer-first culture, and measurable efficiency gains through visionary thinking and pragmatic execution.
            </p>

            <div className="grid grid-cols-3 gap-4 pt-4">
              {[
                { label: 'Faster Integrations', value: '75%' },
                { label: 'Operational Efficiency', value: '25%' },
                { label: 'Portfolio Alignment', value: '100%' }
              ].map((stat, i) => (
                <div key={i} className="p-4 rounded-xl bg-black/20 border border-white/10 backdrop-blur-md shadow-lg hover:bg-black/30 transition-colors">
                  <div className="text-3xl font-bold text-white mb-1 drop-shadow-md">{stat.value}</div>
                  <div className="text-xs text-white/80 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>

            <Button 
              onClick={() => setIsExpanded(!isExpanded)}
              className="bg-teal-500 hover:bg-teal-600 text-white font-semibold px-6 py-6 h-auto text-lg shadow-lg shadow-teal-500/20 transition-all hover:scale-105"
            >
              {isExpanded ? 'Hide Model Details' : 'Learn More About the Model'}
              {isExpanded ? <ChevronUp className="ml-2 h-5 w-5" /> : <ChevronDown className="ml-2 h-5 w-5" />}
            </Button>

            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="mt-6 p-6 rounded-xl bg-white/80 backdrop-blur-md border border-white/40 shadow-xl">
                    <div className="mb-6">
                      <h3 className="text-2xl font-serif mb-2 text-foreground">The Three-Legged Stool Model</h3>
                      <p className="text-muted-foreground text-base">
                        A holistic framework for sustainable digital product innovation.
                      </p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-8">
                      <div className="space-y-6">
                        <div>
                          <h4 className="text-lg font-semibold text-teal-600 mb-2 flex items-center gap-2">
                            <Lightbulb className="h-5 w-5" /> Design (Desirability)
                          </h4>
                          <p className="text-muted-foreground text-sm leading-relaxed">
                            Focuses on human needs and user experience. It ensures we are solving the right problems for the right people, driving adoption and satisfaction.
                          </p>
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold text-blue-600 mb-2 flex items-center gap-2">
                            <TrendingUp className="h-5 w-5" /> Product (Viability)
                          </h4>
                          <p className="text-muted-foreground text-sm leading-relaxed">
                            Aligns innovation with business goals. It ensures that what we build creates sustainable value, generates ROI, and fits within the strategic roadmap.
                          </p>
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold text-green-600 mb-2 flex items-center gap-2">
                            <GitBranch className="h-5 w-5" /> Development (Feasibility)
                          </h4>
                          <p className="text-muted-foreground text-sm leading-relaxed">
                            Grounds ideas in technical reality. It ensures that solutions are scalable, secure, and maintainable within the enterprise ecosystem.
                          </p>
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
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right: Video/Visual */}
          <div className="relative aspect-square max-w-md mx-auto lg:ml-auto">
            <div className="absolute inset-0 bg-gradient-to-tr from-teal-500/20 to-blue-500/20 rounded-full blur-3xl" />
            <div className="relative h-full w-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-black/50 backdrop-blur-sm">
              <img
                src="/three-legged-stool-v2.png"
                alt="Three-Legged Stool Model"
                className="w-full h-full object-cover opacity-90"
              />
              
              {/* Overlay Label */}
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-black/30 backdrop-blur-md rounded-xl border border-white/10">
                <div className="text-sm font-medium text-slate-200 mb-1">The Framework</div>
                <div className="text-lg font-bold text-white">Three-Legged Stool Model</div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Framework Tabs */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {frameworks.map((item, idx) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -5 }}
              className={`p-6 rounded-xl border transition-all cursor-pointer ${
                activeTab === idx 
                  ? 'bg-black/40 border-white/30 shadow-xl backdrop-blur-md' 
                  : 'bg-black/20 border-white/10 hover:bg-black/30 backdrop-blur-sm'
              }`}
              onClick={() => setActiveTab(idx)}
            >
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 bg-white/10 backdrop-blur-sm text-white border border-white/20`}>
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white font-serif drop-shadow-md">{item.title}</h3>
              <p className="text-white/90 text-sm leading-relaxed font-medium">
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
              <Button variant="outline" className="bg-transparent border-white/40 text-white hover:bg-white/10 hover:text-white hover:border-white">
                <Download className="mr-2 h-4 w-4" />
                Interview Guide
              </Button>
              <Button className="bg-teal-600 hover:bg-teal-700 text-white border-none">
                <Download className="mr-2 h-4 w-4" />
                Implementation Plan
              </Button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
