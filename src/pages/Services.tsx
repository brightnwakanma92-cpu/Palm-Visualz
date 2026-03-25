import { motion } from "motion/react";
import { Button } from "../components/ui/Button";
import { Link } from "react-router-dom";
import { MonitorSmartphone, PenTool, Layers, Check } from "lucide-react";

export function Services() {
  const services = [
    {
      id: "ui-ux",
      title: "UI/UX Design",
      icon: <MonitorSmartphone className="w-12 h-12 text-blue-500" />,
      desc: "We design intuitive, frictionless digital experiences that guide users effortlessly toward conversion. From complex SaaS dashboards to high-converting landing pages, we build interfaces that users love and businesses profit from.",
      deliverables: ["Wireframing & Prototyping", "User Research & Testing", "High-Fidelity UI Design", "Design Systems", "Interaction Design"],
      benefits: ["Increased User Retention", "Higher Conversion Rates", "Reduced Development Time", "Enhanced Brand Perception"]
    },
    {
      id: "branding",
      title: "Branding & Identity",
      icon: <PenTool className="w-12 h-12 text-purple-500" />,
      desc: "Your brand is more than a logo; it's the gut feeling people have about your company. We craft comprehensive visual identities that communicate authority, build trust, and differentiate you in crowded markets.",
      deliverables: ["Logo Design & Variations", "Color Palette & Typography", "Brand Guidelines", "Visual Assets", "Brand Strategy"],
      benefits: ["Instant Recognition", "Premium Market Positioning", "Consistent Messaging", "Increased Trust & Loyalty"]
    },
    {
      id: "graphics",
      title: "Graphics Design",
      icon: <Layers className="w-12 h-12 text-pink-500" />,
      desc: "Scroll-stopping visuals designed to capture attention and drive action. Whether it's a pitch deck to secure funding or social media assets to grow your audience, we deliver graphics that perform.",
      deliverables: ["Pitch Decks & Presentations", "Social Media Creatives", "Marketing Collateral", "Digital Ads", "Custom Illustrations"],
      benefits: ["Higher Engagement Rates", "Professional Presentation", "Stronger Ad Performance", "Clear Communication"]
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
            Our <span className="text-blue-500">Expertise</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400 leading-relaxed max-w-2xl mx-auto"
          >
            Specialized design services engineered to solve complex business problems and drive measurable growth.
          </motion.p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto space-y-32">
          {services.map((service, index) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`flex flex-col ${index % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-16 items-center`}
            >
              <div className="flex-1 w-full relative aspect-square lg:aspect-[4/3] rounded-3xl overflow-hidden bg-gray-900 border border-white/10">
                <img 
                  src={`https://picsum.photos/seed/${service.id}/800/600`} 
                  alt={service.title} 
                  className="object-cover w-full h-full opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-black/60 to-transparent" />
                <div className="absolute bottom-8 left-8 p-4 bg-black/50 backdrop-blur-md rounded-2xl border border-white/10">
                  {service.icon}
                </div>
              </div>

              <div className="flex-1 w-full">
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">{service.title}</h2>
                <p className="text-xl text-gray-400 mb-10 leading-relaxed">{service.desc}</p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
                  <div>
                    <h4 className="text-lg font-semibold mb-4 text-white">Deliverables</h4>
                    <ul className="space-y-3">
                      {service.deliverables.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-gray-400">
                          <Check className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-4 text-white">Business Impact</h4>
                    <ul className="space-y-3">
                      {service.benefits.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-gray-400">
                          <Check className="w-5 h-5 text-purple-500 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <Button size="lg" variant="accent" asChild>
                  <Link to="/contact">Discuss Your Project</Link>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6 bg-blue-600/5 border-t border-white/10 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-8">Not sure what you need?</h2>
          <p className="text-xl text-gray-400 mb-10">
            Let's hop on a quick discovery call to analyze your current design and identify areas for immediate improvement.
          </p>
          <Button size="lg" variant="outline" className="h-14 px-10 text-lg" asChild>
            <Link to="/contact">Book a Free Consultation</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
