import { motion } from "motion/react";
import { Button } from "../components/ui/Button";
import { ArrowRight, CheckCircle2, MonitorSmartphone, PenTool, Layers, Star } from "lucide-react";
import { Link } from "react-router-dom";

export function Home() {
  return (
    <div className="w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-20 pb-32 px-6">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.15)_0%,rgba(0,0,0,0)_50%)]" />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] mix-blend-screen" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] mix-blend-screen" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            Elevating Brands Through Premium Design
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[1.1] mb-8"
          >
            Design That Doesn't Just Look Good. <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              It Converts.
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            We craft visually striking, user-centric digital experiences for startups and tech companies ready to dominate their market.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button size="lg" variant="accent" className="w-full sm:w-auto group" asChild>
              <Link to="/contact">
                Start Your Project
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto" asChild>
              <Link to="/portfolio">View Our Work</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-12 border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-widest mb-8">Trusted by innovative companies</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Placeholder Logos */}
            {['Acme Corp', 'GlobalTech', 'Nexus', 'Stark Ind', 'Wayne Ent'].map((logo, i) => (
              <div key={i} className="text-xl font-bold font-display tracking-wider text-white">{logo}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-32 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">What We Do Best</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">Strategic design solutions engineered to solve complex problems and drive measurable growth.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <MonitorSmartphone className="w-8 h-8 text-blue-400" />,
                title: "UI/UX Design",
                desc: "Intuitive, user-centric interfaces that reduce friction and increase conversion rates."
              },
              {
                icon: <PenTool className="w-8 h-8 text-purple-400" />,
                title: "Brand Identity",
                desc: "Memorable visual systems that position your company as a premium market leader."
              },
              {
                icon: <Layers className="w-8 h-8 text-pink-400" />,
                title: "Graphics Design",
                desc: "High-impact marketing assets, pitch decks, and social creatives that demand attention."
              }
            ].map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group"
              >
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="py-32 px-6 bg-black relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Selected Work</h2>
              <p className="text-gray-400 max-w-xl text-lg">A glimpse into how we've transformed ideas into digital reality.</p>
            </div>
            <Button variant="outline" asChild>
              <Link to="/portfolio">See All Projects</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2].map((item) => (
              <motion.div 
                key={item}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden mb-6 bg-gray-900">
                  <img 
                    src={`https://picsum.photos/seed/project${item}/800/600`} 
                    alt="Project preview" 
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">Fintech Dashboard {item}</h3>
                    <p className="text-gray-400">UI/UX Design â€¢ Web App</p>
                  </div>
                  <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                    <ArrowRight className="w-5 h-5 -rotate-45 group-hover:rotate-0 transition-transform" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-32 px-6 bg-white/5 border-y border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-8">Why Partner With Palm Visualz?</h2>
            <div className="space-y-6">
              {[
                "Conversion-Focused Approach",
                "Pixel-Perfect Execution",
                "Rapid Turnaround Times",
                "Direct Communication"
              ].map((point, i) => (
                <div key={i} className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-blue-500 shrink-0 mt-1" />
                  <div>
                    <h4 className="text-xl font-bold mb-2">{point}</h4>
                    <p className="text-gray-400">We prioritize results over aesthetics alone. Every design decision is backed by user psychology and business goals.</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative aspect-square rounded-3xl overflow-hidden bg-gray-900">
             <img 
                src="https://picsum.photos/seed/workspace/800/800?blur=2" 
                alt="Workspace" 
                className="object-cover w-full h-full opacity-80"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/40 to-transparent mix-blend-overlay" />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-16">Don't Just Take Our Word For It</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-8 rounded-3xl bg-white/5 border border-white/10">
                <div className="flex gap-1 mb-6 text-yellow-500">
                  {[1,2,3,4,5].map(star => <Star key={star} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                  "Palm Visualz completely transformed our platform. Our user retention increased by 40% within the first month of launching the new design."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gray-800 overflow-hidden">
                    <img src={`https://picsum.photos/seed/avatar${i}/100/100`} alt="Client" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h4 className="font-bold">Sarah Jenkins</h4>
                    <p className="text-sm text-gray-500">CEO, TechFlow</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-600/10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-8">Ready to Elevate Your Brand?</h2>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Stop losing potential clients to bad design. Let's build an experience that commands attention and drives revenue.
          </p>
          <Button size="lg" variant="accent" className="h-14 px-10 text-lg" asChild>
            <Link to="/contact">Book Your Free Strategy Call</Link>
          </Button>
          <p className="mt-6 text-sm text-gray-500">Limited spots available for next month.</p>
        </div>
      </section>
    </div>
  );
}
