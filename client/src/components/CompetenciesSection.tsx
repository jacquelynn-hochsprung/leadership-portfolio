import { motion } from 'framer-motion';
import { Progress } from '@/components/ui/progress';
import { 
  Brain, 
  Cloud, 
  Users, 
  Lightbulb, 
  Briefcase, 
  MessageSquare,
  TrendingUp
} from 'lucide-react';

const competencies = [
  {
    category: "AI, Data & Responsible Technology",
    icon: Brain,
    color: "bg-blue-600",
    level: "Advanced",
    progress: 85,
    skills: [
      "Knowledge graphs",
      "AI governance frameworks",
      "Responsible AI principles",
      "Data Analytics & Business Intelligence",
      "Healthcare IT Systems (Epic, HL7/FHIR)"
    ]
  },
  {
    category: "Enterprise & Cloud Platforms",
    icon: Cloud,
    color: "bg-teal-500",
    level: "Expert",
    progress: 92,
    skills: [
      "Azure MLOps",
      "Adobe Experience Cloud",
      "8-platform integration (70K+ users)",
      "Cloud Architecture & API Modernization"
    ]
  },
  {
    category: "Business & Strategy",
    icon: Briefcase,
    color: "bg-green-600",
    level: "Expert",
    progress: 95,
    skills: [
      "Product Management & Lifecycle Ownership",
      "Strategic Planning & Business Case Development",
      "ROI Analysis & Value Realization (188% ROI)",
      "Go-to-Market Strategy & Adoption",
      "Budget Management ($20M+)"
    ]
  },
  {
    category: "Organizational Transformation",
    icon: Users,
    color: "bg-orange-500",
    level: "Advanced",
    progress: 88,
    skills: [
      "Community of Practice",
      "Developer-first cultures (42% improvement)",
      "Change Leadership",
      "Agile/Scrum Methodologies",
      "Vendor & Partner Relationship Management"
    ]
  },
  {
    category: "Human-Centered Innovation",
    icon: Lightbulb,
    color: "bg-pink-500",
    level: "Expert",
    progress: 92,
    skills: [
      "User research",
      "Accessibility-first design",
      "Healthcare innovation with patient impact",
      "Design Thinking & User-Centric Innovation"
    ]
  },
  {
    category: "Communication & Innovation",
    icon: MessageSquare,
    color: "bg-yellow-500",
    level: "Expert",
    progress: 90,
    skills: [
      "Executive Presentations & Storytelling",
      "Technical Documentation & Knowledge Sharing",
      "Process Optimization & Continuous Improvement",
      "Industry Thought Leadership & Speaking"
    ]
  }
];

export default function CompetenciesSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/purple-gold.mp4" type="video/mp4" />
        </video>
      </div>

      <div className="container relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-serif text-white drop-shadow-md">
            Core Competencies
          </h2>
          <p className="text-xl text-white/90 drop-shadow-sm font-medium">
            A comprehensive skillset bridging technical expertise, strategic vision, and human-centered leadership.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {competencies.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-white/40 hover:shadow-xl transition-shadow"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${item.color} bg-opacity-10`}>
                    <item.icon className={`h-6 w-6 ${item.color.replace('bg-', 'text-')}`} />
                  </div>
                  <h3 className="text-xl font-bold font-serif text-slate-900">{item.category}</h3>
                </div>
                <span className="text-xs font-semibold px-2 py-1 bg-slate-100 text-slate-600 rounded-full">
                  {item.level}
                </span>
              </div>

              <div className="mb-4">
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-slate-700">Proficiency</span>
                  <span className="font-bold text-slate-900">{item.progress}%</span>
                </div>
                <Progress value={item.progress} className="h-2" indicatorClassName={item.color} />
              </div>

              <div className="flex flex-wrap gap-2">
                {item.skills.map((skill, idx) => (
                  <span 
                    key={idx}
                    className="text-xs px-2 py-1 bg-slate-50 text-slate-600 border border-slate-200 rounded-md"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Leadership & Promotion Velocity Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto bg-gradient-to-br from-white to-blue-50 rounded-2xl p-8 md:p-10 shadow-xl border border-blue-100 relative overflow-hidden"
        >
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <div className="p-3 bg-orange-100 rounded-xl shrink-0">
              <TrendingUp className="h-8 w-8 text-orange-600" />
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold font-serif text-blue-900 mb-4">
                Leadership & Promotion Velocity
              </h3>
              <p className="text-slate-700 text-lg leading-relaxed font-medium">
                Recognized for growth mindset leadership and data-driven approach to digital transformation. 
                Career progression reflects consistent excellence: <span className="font-bold text-teal-700">3 out-of-cycle promotions</span> and <span className="font-bold text-teal-700">2 in-cycle promotions</span> since <span className="font-bold text-teal-700">2008</span>, advancing from individual contributor to enterprise-level strategic roles based on sustained performance and positive 360-degree leadership reviews.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
