import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 1.05 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 1.5, ease: "easeOut" },
    },
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden bg-brand-bg">
      {/* Decorative background glows */}
      <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] bg-brand-gold/6 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-[10%] right-[-10%] w-[600px] h-[600px] bg-brand-gold/4 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        
        {/* Hero Content */}
        <motion.div 
          className="lg:col-span-6 flex flex-col justify-center text-left"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Subheader */}
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-border glass-panel w-fit mb-6 text-brand-gold text-xs tracking-wider uppercase font-semibold"
          >
            <Sparkles size={12} />
            <span>Redefining Space & Form</span>
          </motion.div>

          {/* Heading */}
          <motion.h1 
            variants={itemVariants}
            className="font-display text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight text-brand-text leading-[1.1] mb-6"
          >
            Creating Spaces <br />
            That Mirror Your <br />
            <span className="gold-gradient-text">Inner Harmony</span>
          </motion.h1>

          {/* Description */}
          <motion.p 
            variants={itemVariants}
            className="text-base sm:text-lg text-brand-text-muted mb-8 max-w-xl font-light leading-relaxed"
          >
            Idinoro blends elegant minimalism, luxurious details, and state-of-the-art aesthetics to shape bespoke, timeless interiors that resonate with intentionality.
          </motion.p>

          {/* Buttons */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 mb-12"
          >
            <a href="#portfolio" className="gold-button px-8 py-3.5 rounded text-center text-sm font-semibold tracking-wide flex items-center justify-center gap-2">
              Explore Our Portfolio <ArrowRight size={16} />
            </a>
            <a href="#contact" className="gold-button-outline px-8 py-3.5 rounded text-center text-sm font-semibold tracking-wide flex items-center justify-center">
              Schedule Consultation
            </a>
          </motion.div>

          {/* Statistics */}
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-3 gap-6 pt-6 border-t border-brand-border"
          >
            <div>
              <p className="font-display text-2xl sm:text-3xl font-bold text-brand-text mb-1">150+</p>
              <p className="text-xs text-brand-text-muted tracking-wider uppercase">Spaces Designed</p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-bold text-brand-text mb-1">12+</p>
              <p className="text-xs text-brand-text-muted tracking-wider uppercase">Years Curation</p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-bold text-brand-text mb-1">4.9/5</p>
              <p className="text-xs text-brand-text-muted tracking-wider uppercase">Satisfaction</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Hero Image Showcase */}
        <div className="lg:col-span-6 relative w-full h-[320px] sm:h-[450px] lg:h-[550px] flex items-center justify-center">
          {/* Framer border outline */}
          <div className="absolute inset-0 border border-brand-border rounded-lg translate-x-4 translate-y-4 pointer-events-none z-0" />
          
          <motion.div 
            className="relative w-full h-full rounded-lg overflow-hidden border border-brand-border shadow-2xl z-10"
            variants={imageVariants}
            initial="hidden"
            animate="visible"
          >
            <img 
              src="/images/hero_interior.png" 
              alt="Luxurious modern living room interior styled by Idinoro" 
              className="w-full h-full object-cover"
              loading="eager"
            />
            {/* Dark gradient mask */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-bg/50 via-transparent to-transparent pointer-events-none" />
          </motion.div>

          {/* Micro Card float */}
          <motion.div 
            initial={{ opacity: 0, x: 30, y: 30 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="absolute bottom-6 left-6 z-20 px-5 py-4 rounded-lg glass-panel max-w-[200px] border border-brand-border hidden sm:block shadow-lg"
          >
            <p className="font-display text-sm font-bold text-brand-text mb-1">Modern Minimalism</p>
            <p className="text-[11px] text-brand-text-muted font-light leading-relaxed">
              Curated living spaces emphasizing natural light and structural harmony.
            </p>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
