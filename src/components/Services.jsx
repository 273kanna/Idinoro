import React from "react";
import { motion } from "framer-motion";
import { Home, Briefcase, Compass, LayoutGrid } from "lucide-react";

export default function Services() {
  const servicesList = [
    {
      icon: <Home className="text-brand-gold" size={28} />,
      title: "Residential Design",
      desc: "Tailored concepts for luxury homes, apartments, and private residences. We harmonize comfort, style, and functionality to craft your personal sanctuary.",
    },
    {
      icon: <Briefcase className="text-brand-gold" size={28} />,
      title: "Commercial Spaces",
      desc: "Sophisticated interiors for premium offices, boutiques, galleries, and corporate lobbies that reflect brand identity while maximizing productivity.",
    },
    {
      icon: <Compass className="text-brand-gold" size={28} />,
      title: "Bespoke Furniture",
      desc: "Custom furniture design and elite curation. We select materials, textures, and silhouettes to match the exact aesthetic requirements of your space.",
    },
    {
      icon: <LayoutGrid className="text-brand-gold" size={28} />,
      title: "Spatial Curation",
      desc: "Strategic space planning and architectural re-configurations. We optimize fluid circulation, scale, and layout lines for elegant flow.",
    },
  ];

  const headerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="services" className="py-24 bg-brand-bg-soft relative overflow-hidden">
      {/* Glow */}
      <div className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] bg-brand-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          className="text-center max-w-2xl mx-auto mb-16"
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="font-display text-xs text-brand-gold tracking-widest uppercase font-semibold mb-3">Our Offerings</h2>
          <p className="font-display text-3xl sm:text-4xl font-bold text-brand-text mb-4">
            Services Shaped Around Intentionality
          </p>
          <div className="w-16 h-[2px] bg-brand-gold mx-auto mb-6" />
          <p className="text-brand-text-muted font-light leading-relaxed">
            We deliver end-to-end design solutions that synthesize spatial physics, structural lighting, and custom material palettes.
          </p>
        </motion.div>

        {/* Services Cards Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {servicesList.map((service, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="glass-panel glass-panel-hover p-8 md:p-10 rounded-xl border border-brand-border flex flex-col sm:flex-row gap-6 items-start"
            >
              <div className="p-4 rounded-lg bg-brand-bg border border-brand-border flex-shrink-0 flex items-center justify-center">
                {service.icon}
              </div>
              <div className="flex-grow">
                <h3 className="font-display text-xl font-semibold text-brand-text mb-3 tracking-wide">{service.title}</h3>
                <p className="text-brand-text-muted text-sm font-light leading-relaxed">{service.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
