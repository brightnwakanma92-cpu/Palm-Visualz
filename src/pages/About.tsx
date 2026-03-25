import { motion } from "motion/react";
import { Button } from "../components/ui/Button";
import { Link } from "react-router-dom";
import { Target, Zap, Shield, Users } from "lucide-react";

export function About() {
  return (
    <div className="w-full overflow-hidden">
      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold tracking-tighter mb-8"
          >
            We Are <span className="text-blue-500">Palm Visualz</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400 leading-relaxed max-w-2xl mx-auto"
          >
            A premium design agency dedicated to transforming ambitious startups into market leaders through strategic visual storytelling and intuitive user experiences.
          </motion.p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-gray-900">
            <img 
              src="https://picsum.photos/seed/agency/800/1000" 
              alt="Our Agency" 
              className="object-cover w-full h-full opacity-80"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          </div>
          <div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-8">Our Story</h2>
            <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
              <p>
                Palm Visualz was born from a simple observation: too many incredible products fail because their design doesn't communicate their true value.
              </p>
              <p>
                We saw startups struggling to gain traction, not because their tech was bad, but because their user interfaces were confusing and their branding lacked authority.
              </p>
              <p>
                Since our inception, we've partnered with forward-thinking founders to bridge that gap. We combine deep psychological insights with cutting-edge aesthetics to create digital experiences that don't just look pretty—they convert.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-32 px-6 bg-white/5 border-y border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Core Values</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">The principles that guide every pixel we push and every strategy we develop.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Target className="w-8 h-8 text-blue-500" />, title: "Purpose-Driven", desc: "Every design choice must serve a specific business objective." },
              { icon: <Zap className="w-8 h-8 text-yellow-500" />, title: "Innovation First", desc: "We don't follow trends; we set them through bold experimentation." },
              { icon: <Shield className="w-8 h-8 text-green-500" />, title: "Uncompromising Quality", desc: "Good enough is never enough. We strive for perfection in details." },
              { icon: <Users className="w-8 h-8 text-purple-500" />, title: "True Partnership", desc: "We act as an extension of your team, fully invested in your success." }
            ].map((value, i) => (
              <div key={i} className="p-8 rounded-3xl bg-black border border-white/10 hover:border-white/30 transition-colors">
                <div className="mb-6">{value.icon}</div>
                <h3 className="text-xl font-bold mb-4">{value.title}</h3>
                <p className="text-gray-400 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Positioning */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-8">The Creative Force</h2>
          <p className="text-xl text-gray-400 mb-12 leading-relaxed">
            Led by industry veterans, Palm Visualz operates as a highly specialized strike team. We bring together top-tier talent in UI/UX, branding, and graphic design to deliver enterprise-level quality with startup agility.
          </p>
          <Button size="lg" variant="outline" asChild>
            <Link to="/portfolio">See Our Capabilities</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
