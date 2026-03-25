import { motion } from "motion/react";
import { Button } from "../components/ui/Button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export function Portfolio() {
  const projects = [
    {
      id: 1,
      title: "Nexus Fintech App",
      category: "UI/UX Design",
      desc: "Redesigned the core dashboard to simplify complex financial data, resulting in a 45% increase in daily active users and a 30% reduction in support tickets.",
      image: "https://picsum.photos/seed/fintech/1200/800",
      tags: ["Dashboard", "Mobile App", "Finance"]
    },
    {
      id: 2,
      title: "Aura Health Branding",
      category: "Brand Identity",
      desc: "Developed a calming, authoritative visual identity for a mental health startup. The new branding helped them secure $2M in seed funding.",
      image: "https://picsum.photos/seed/health/1200/800",
      tags: ["Logo", "Typography", "Guidelines"]
    },
    {
      id: 3,
      title: "Velocity SaaS Landing",
      category: "Web Design",
      desc: "Created a high-converting landing page focused on clear value propositions and strong CTAs. Conversion rate jumped from 1.2% to 4.8%.",
      image: "https://picsum.photos/seed/saas/1200/800",
      tags: ["Landing Page", "Conversion", "SaaS"]
    },
    {
      id: 4,
      title: "Lumina Pitch Deck",
      category: "Graphics Design",
      desc: "Designed a compelling 15-slide pitch deck that clearly communicated complex AI technology to non-technical investors.",
      image: "https://picsum.photos/seed/pitch/1200/800",
      tags: ["Presentation", "Investor", "AI"]
    }
  ];

  return (
    <div className="w-full overflow-hidden">
      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold tracking-tighter mb-8"
          >
            Selected <span className="text-blue-500">Work</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400 leading-relaxed max-w-2xl mx-auto"
          >
            A showcase of strategic design solutions that have transformed businesses and driven measurable results.
          </motion.p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {projects.map((project, index) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index % 2 === 0 ? 0 : 0.2 }}
              className="group cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden mb-8 bg-gray-900 border border-white/10">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                <div className="absolute top-6 left-6 flex gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-black/50 backdrop-blur-md rounded-full text-xs font-medium border border-white/10">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-sm font-medium text-blue-500 mb-2">{project.category}</p>
                  <h3 className="text-3xl font-bold">{project.title}</h3>
                </div>
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all shrink-0">
                  <ArrowRight className="w-5 h-5 -rotate-45 group-hover:rotate-0 transition-transform" />
                </div>
              </div>
              
              <p className="text-gray-400 leading-relaxed text-lg">
                {project.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6 bg-white/5 border-t border-white/10 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-8">Your Project Could Be Next</h2>
          <p className="text-xl text-gray-400 mb-10">
            We're currently accepting new clients for Q3. Let's discuss how we can elevate your brand's digital presence.
          </p>
          <Button size="lg" variant="accent" className="h-14 px-10 text-lg" asChild>
            <Link to="/contact">Start Your Project</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
