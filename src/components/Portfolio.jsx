import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function Portfolio() {
  const categories = ["All", "Residential", "Commercial", "Furniture"];

  const projects = [
    {
      id: 1,
      title: "Sleek Charcoal Living Room",
      category: "Residential",
      image: "/images/hero_interior.png",
      specs: "1,200 sq.ft | Mumbai"
    },
    {
      id: 2,
      title: "Minimalist Oasis Bedroom",
      category: "Residential",
      image: "/images/residential_interior.png",
      specs: "450 sq.ft | Delhi"
    },
    {
      id: 3,
      title: "Summit Corporate Plaza Lobby",
      category: "Commercial",
      image: "/images/commercial_interior.png",
      specs: "3,500 sq.ft | Bangalore"
    },
    {
      id: 4,
      title: "Bespoke Walnut Lounge Chair",
      category: "Furniture",
      image: "/images/furniture_detail.png",
      specs: "Custom Curation"
    }
  ];

  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = activeCategory === "All"
    ? projects
    : projects.filter(project => project.category === activeCategory);

  const headerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section id="portfolio" className="py-24 bg-brand-bg relative">
      {/* Decorative Blur */}
      <div className="absolute bottom-[10%] left-[-5%] w-[450px] h-[450px] bg-brand-gold/4 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <motion.div 
          className="text-center max-w-2xl mx-auto mb-16"
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="font-display text-xs text-brand-gold tracking-widest uppercase font-semibold mb-3">Portfolio</h2>
          <p className="font-display text-3xl sm:text-4xl font-bold text-brand-text mb-4">
            Curation of Exquisite Spaces
          </p>
          <div className="w-16 h-[2px] bg-brand-gold mx-auto mb-6" />
          <p className="text-brand-text-muted font-light leading-relaxed">
            A selective showcase of our residential retreats, state-of-the-art office designs, and custom-tailored interior pieces.
          </p>
        </motion.div>

        {/* Filter Categories Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded text-xs uppercase tracking-widest font-semibold transition-all duration-300 ${
                activeCategory === category
                  ? "bg-brand-gold text-brand-bg border border-brand-gold shadow-md"
                  : "bg-transparent text-brand-text-muted border border-brand-border hover:border-brand-gold/50 hover:text-brand-text"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Grid Showcase */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                key={project.id}
                className="group relative h-[320px] sm:h-[400px] overflow-hidden rounded-xl border border-brand-border cursor-pointer shadow-xl"
              >
                {/* Background Image */}
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />

                {/* Warm Linen Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-bg/95 via-brand-bg/40 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95" />

                {/* Card Details (Revealed / Positioned bottom) */}
                <div className="absolute bottom-0 left-0 w-full p-8 flex flex-col justify-end z-20">
                  <div className="flex justify-between items-end">
                    <div>
                      <span className="text-[10px] text-brand-gold tracking-widest uppercase font-bold mb-2 block">
                        {project.category}
                      </span>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-brand-text mb-2 group-hover:text-brand-gold transition-colors duration-300">
                        {project.title}
                      </h3>
                      <p className="text-xs text-brand-text-muted font-light">
                        {project.specs}
                      </p>
                    </div>

                    <div className="w-10 h-10 rounded-full border border-brand-gold/30 flex items-center justify-center bg-brand-bg/85 group-hover:bg-brand-gold group-hover:border-brand-gold transition-all duration-300">
                      <ArrowUpRight size={18} className="text-brand-gold group-hover:text-brand-bg transition-colors duration-300" />
                    </div>
                  </div>
                </div>

                {/* Subtle border outline highlight */}
                <div className="absolute inset-0 border border-transparent rounded-xl pointer-events-none group-hover:border-brand-gold/25 transition-colors duration-500 z-30" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
