import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      quote: "Idinoro transformed our corporate headquarters into an office that doesn't just look sophisticated, but inspires our entire team. Their focus on minimal geometry and custom walnut detailing is outstanding.",
      name: "Devendra Singhal",
      role: "CEO, Summit Ventures",
      rating: 5,
    },
    {
      id: 2,
      quote: "The master bedroom suite they designed for us is an absolute sanctuary. The subtle use of warm HSL palettes, linen drapery, and smart hidden lighting makes it feel like an ultra-luxury boutique hotel.",
      name: "Ananya Deshmukh",
      role: "Private Client",
      rating: 5,
    },
    {
      id: 3,
      quote: "Their bespoke furniture curation is stellar. The custom lounge chair they built is the centerpiece of my living area. Exceptional craftsmanship and an incredibly professional team.",
      name: "Rohit Malhotra",
      role: "Architectural Collector",
      rating: 5,
    },
  ];

  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 8000);
    return () => clearInterval(timer);
  }, [current]);

  const handlePrev = () => {
    setDirection(-1);
    setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
    exit: (dir) => ({
      x: dir > 0 ? -100 : 100,
      opacity: 0,
      transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
    }),
  };

  return (
    <section id="testimonials" className="py-24 bg-brand-bg-soft relative overflow-hidden">
      {/* Glow decorations */}
      <div className="absolute top-[10%] left-[-15%] w-[500px] h-[500px] bg-brand-gold/4 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-15%] w-[450px] h-[450px] bg-brand-gold/3 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Quote Icon Background decoration */}
        <div className="absolute top-0 left-6 text-brand-text/5 pointer-events-none hidden sm:block">
          <Quote size={180} strokeWidth={0.5} />
        </div>

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display text-xs text-brand-gold tracking-widest uppercase font-semibold mb-3">Testimonials</h2>
          <p className="font-display text-3xl font-bold text-brand-text mb-4">
            Words From Our Clients
          </p>
          <div className="w-16 h-[2px] bg-brand-gold mx-auto" />
        </div>

        {/* Carousel Slider */}
        <div className="relative min-h-[250px] sm:min-h-[220px] flex items-center justify-center">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={testimonials[current].id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full text-center glass-panel p-8 sm:p-12 rounded-2xl border border-brand-border"
            >
              {/* Stars */}
              <div className="flex justify-center gap-1.5 mb-6">
                {[...Array(testimonials[current].rating)].map((_, i) => (
                  <Star key={i} size={16} fill="#704214" className="text-brand-gold" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-brand-text text-base sm:text-lg lg:text-xl font-light italic leading-relaxed mb-8 max-w-2xl mx-auto">
                "{testimonials[current].quote}"
              </p>

              {/* Client Info */}
              <div>
                <h4 className="font-display text-base font-semibold text-brand-text tracking-wide">
                  {testimonials[current].name}
                </h4>
                <p className="text-xs text-brand-text-muted mt-1 font-light tracking-wider uppercase">
                  {testimonials[current].role}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex justify-center gap-4 mt-8">
          <button
            onClick={handlePrev}
            className="w-12 h-12 rounded-full border border-brand-border flex items-center justify-center bg-brand-bg hover:border-brand-gold hover:text-brand-gold transition-all duration-300"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={handleNext}
            className="w-12 h-12 rounded-full border border-brand-border flex items-center justify-center bg-brand-bg hover:border-brand-gold hover:text-brand-gold transition-all duration-300"
            aria-label="Next testimonial"
          >
            <ChevronRight size={20} />
          </button>
        </div>

      </div>
    </section>
  );
}
