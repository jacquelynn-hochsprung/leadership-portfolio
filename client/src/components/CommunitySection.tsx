import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { 
  Lightbulb, 
  TrendingUp, 
  GitBranch, 
  Users, 
  Download,
  ArrowRight
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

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

  return (
    <section className="py-24 relative overflow-hidden bg-gradient-to-br from-[#1a237e] via-[#3949ab] to-[#7986cb] text-white">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay"
        >
          <source src="/video-bg-cop-clean.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a237e]/90 via-[#3949ab]/80 to-[#7986cb]/90 mix-blend-multiply" />
      </div>
      
      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          
          {/* Left: Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-sm font-medium">
              <Users className="h-4 w-4" />
              Founded 2025
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold leading-tight font-serif">
              Digital Product Innovation <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-500">
                Community of Practice
              </span>
            </h2>
            
            <p className="text-lg text-slate-300 leading-relaxed">
              Enterprise-wide community driving AI-ready ways of working, developer-first culture, and measurable efficiency gains through visionary thinking and pragmatic execution.
            </p>

            <div className="grid grid-cols-3 gap-4 pt-4">
              {[
                { label: 'Faster Integrations', value: '75%' },
                { label: 'Operational Efficiency', value: '25%' },
                { label: 'Portfolio Alignment', value: '100%' }
              ].map((stat, i) => (
                <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                  <div className="text-3xl font-bold text-teal-400 mb-1">{stat.value}</div>
                  <div className="text-xs text-slate-400">{stat.label}</div>
                </div>
              ))}
            </div>

            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-teal-500 hover:bg-teal-600 text-white font-semibold px-6 py-6 h-auto text-lg shadow-lg shadow-teal-500/20 transition-all hover:scale-105">
                  Learn More About the Model
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-3xl bg-slate-900 border-slate-800 text-white">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-serif mb-2">The Three-Legged Stool Model</DialogTitle>
                  <DialogDescription className="text-slate-400 text-base">
                    A holistic framework for sustainable digital product innovation.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid md:grid-cols-2 gap-8 py-6">
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-lg font-semibold text-teal-400 mb-2 flex items-center gap-2">
                        <Lightbulb className="h-5 w-5" /> Design (Desirability)
                      </h4>
                      <p className="text-slate-300 text-sm leading-relaxed">
                        Focuses on human needs and user experience. It ensures we are solving the right problems for the right people, driving adoption and satisfaction.
                      </p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-blue-400 mb-2 flex items-center gap-2">
                        <TrendingUp className="h-5 w-5" /> Product (Viability)
                      </h4>
                      <p className="text-slate-300 text-sm leading-relaxed">
                        Aligns innovation with business goals. It ensures that what we build creates sustainable value, generates ROI, and fits within the strategic roadmap.
                      </p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-green-400 mb-2 flex items-center gap-2">
                        <GitBranch className="h-5 w-5" /> Development (Feasibility)
                      </h4>
                      <p className="text-slate-300 text-sm leading-relaxed">
                        Grounds ideas in technical reality. It ensures that solutions are scalable, secure, and maintainable within the enterprise ecosystem.
                      </p>
                    </div>
                  </div>
                  <div className="relative rounded-xl overflow-hidden border border-white/10 bg-black/50">
                    <img 
                      src="/three-legged-stool-v2.png" 
                      alt="Three-Legged Stool Diagram" 
                      className="w-full h-full object-cover opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-6 flex items-end">
                      <p className="text-white/90 text-sm italic">
                        "Innovation requires all three legs to stand. If one is missing, the stool falls."
                      </p>
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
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
                  ? 'bg-white/10 border-teal-500/50 shadow-[0_0_30px_rgba(20,184,166,0.1)]' 
                  : 'bg-white/5 border-white/10 hover:bg-white/10'
              }`}
              onClick={() => setActiveTab(idx)}
            >
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${item.bg} ${item.color}`}>
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white font-serif">{item.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Resources / Downloads */}
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-2xl p-8 md:p-12 border border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-2 text-white font-serif">Change Leadership Resources</h3>
              <p className="text-slate-400 max-w-xl">
                Tools and guides developed to support the Digital Transformation Office reorganization and maintain innovation velocity.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button variant="outline" className="bg-transparent border-white/20 text-white hover:bg-white/10 hover:text-white">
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
