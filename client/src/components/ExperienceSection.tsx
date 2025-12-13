import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Calendar, Building2, ArrowRight } from 'lucide-react';

const experiences = [
  {
    role: "Principal Product Manager, Technical",
    company: "Microsoft",
    period: "2022 - Present",
    description: "Leading AI transformation and strategic product initiatives across the enterprise.",
    achievements: [
      "Spearheaded the integration of AI-driven analytics for 50+ internal tools.",
      "Managed cross-functional teams of 30+ engineers and designers.",
      "Delivered 188% ROI on key infrastructure projects."
    ]
  },
  {
    role: "Senior Product Manager",
    company: "Mayo Clinic",
    period: "2018 - 2022",
    description: "Directed digital health product strategy and patient experience optimization.",
    achievements: [
      "Launched patient-facing mobile app with 1M+ active users.",
      "Reduced appointment scheduling friction by 40%.",
      "Established the Digital Product Community of Practice."
    ]
  },
  {
    role: "Product Owner",
    company: "Optum",
    period: "2015 - 2018",
    description: "Owned the roadmap for healthcare payer solutions and claims processing.",
    achievements: [
      "Modernized legacy claims systems, improving processing speed by 60%.",
      "Led agile transformation for 3 scrum teams.",
      "Implemented automated fraud detection algorithms."
    ]
  }
];

export default function ExperienceSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container">
        
        {/* Header Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden mb-16 text-center p-12 md:p-16 shadow-2xl"
          style={{
            background: 'linear-gradient(135deg, #4a1d96 0%, #3b82f6 50%, #14b8a6 100%)'
          }}
        >
          <div className="relative z-10">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-4 font-serif tracking-tight">
              Professional<br />Experience
            </h2>
            <div className="w-24 h-1 bg-white/30 mx-auto my-6 rounded-full" />
            <p className="text-xl md:text-2xl text-blue-50 font-light max-w-2xl mx-auto leading-relaxed">
              19+ years of transformational leadership delivering measurable outcomes
            </p>
          </div>
          
          {/* Decorative Background Elements */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute top-[-50%] left-[-10%] w-[500px] h-[500px] bg-purple-500/30 rounded-full blur-3xl" />
            <div className="absolute bottom-[-50%] right-[-10%] w-[500px] h-[500px] bg-teal-500/30 rounded-full blur-3xl" />
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-8 md:pl-0"
            >
              {/* Timeline Line (Desktop) */}
              <div className="hidden md:block absolute left-[50%] top-0 bottom-0 w-px bg-slate-200 -translate-x-1/2" />
              
              <div className={`md:flex items-center justify-between gap-10 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-[50%] w-4 h-4 bg-white border-4 border-primary rounded-full -translate-x-[5px] md:-translate-x-1/2 mt-6 z-10 shadow-sm" />

                {/* Date (Desktop) */}
                <div className={`hidden md:block w-1/2 ${index % 2 === 0 ? 'text-left' : 'text-right'}`}>
                  <Badge variant="outline" className="text-lg py-1 px-4 border-primary/20 text-primary bg-primary/5">
                    {exp.period}
                  </Badge>
                </div>

                {/* Content Card */}
                <div className="md:w-1/2">
                  <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-100 shadow-lg hover:shadow-xl transition-shadow duration-300 group">
                    <div className="flex items-center justify-between mb-4 md:hidden">
                      <Badge variant="secondary" className="bg-blue-50 text-primary">
                        {exp.period}
                      </Badge>
                    </div>
                    
                    <h3 className="text-2xl font-bold text-slate-900 mb-1 font-serif group-hover:text-primary transition-colors">
                      {exp.role}
                    </h3>
                    
                    <div className="flex items-center text-slate-500 mb-4 font-medium">
                      <Building2 className="w-4 h-4 mr-2" />
                      {exp.company}
                    </div>
                    
                    <p className="text-slate-600 mb-6 leading-relaxed">
                      {exp.description}
                    </p>
                    
                    <ul className="space-y-3">
                      {exp.achievements.map((item, i) => (
                        <li key={i} className="flex items-start text-sm text-slate-600">
                          <ArrowRight className="w-4 h-4 mr-2 text-teal-500 shrink-0 mt-0.5" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
