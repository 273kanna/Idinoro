import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, MapPin, Mail, Phone, Clock, CheckCircle } from "lucide-react";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    spaceType: "Residential",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API request
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormState({ name: "", email: "", spaceType: "Residential", message: "" });
    }, 1500);
  };

  const contactInfo = [
    {
      icon: <MapPin className="text-brand-gold" size={20} />,
      label: "Studio Location",
      value: "Level 4, Nariman Point, Mumbai, India",
    },
    {
      icon: <Mail className="text-brand-gold" size={20} />,
      label: "Email Address",
      value: "hello@idinoro.com",
    },
    {
      icon: <Phone className="text-brand-gold" size={20} />,
      label: "Phone Contact",
      value: "+91 (22) 555-0192",
    },
    {
      icon: <Clock className="text-brand-gold" size={20} />,
      label: "Studio Hours",
      value: "Mon - Fri: 9:00 AM - 6:00 PM",
    },
  ];

  return (
    <section id="contact" className="py-24 bg-brand-bg relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Contact Details Column */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-xs text-brand-gold tracking-widest uppercase font-semibold mb-3">Get in Touch</h2>
            <h3 className="font-display text-3xl sm:text-4xl font-bold text-brand-text mb-6 leading-tight">
              Let's Co-Create Your <br />
              Next Spaces
            </h3>
            <p className="text-brand-text-muted font-light leading-relaxed mb-10 max-w-md">
              Whether you are re-imagining a residential retreat or planning a flagship commercial lobby, we are eager to collaborate on your vision.
            </p>

            <div className="flex flex-col gap-6">
              {contactInfo.map((info, idx) => (
                <div key={idx} className="flex gap-4 items-start">
                  <div className="p-3 rounded bg-brand-bg-soft border border-brand-border flex-shrink-0">
                    {info.icon}
                  </div>
                  <div>
                    <h4 className="text-xs text-brand-text-muted font-semibold tracking-wider uppercase mb-1">
                      {info.label}
                    </h4>
                    <p className="text-sm text-brand-text font-light">
                      {info.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-8 sm:p-10 rounded-xl border border-brand-border relative overflow-hidden">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="contact-form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col gap-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Name */}
                      <div className="flex flex-col gap-2">
                        <label htmlFor="name" className="text-xs text-brand-text-muted uppercase tracking-wider font-semibold">
                          Your Name
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          value={formState.name}
                          onChange={handleChange}
                          className="bg-brand-bg/80 border border-brand-border rounded px-4 py-3 text-sm text-brand-text focus:outline-none focus:border-brand-gold transition-colors duration-300"
                          placeholder="e.g. Rahul Sharma"
                        />
                      </div>

                      {/* Email */}
                      <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="text-xs text-brand-text-muted uppercase tracking-wider font-semibold">
                          Email Address
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formState.email}
                          onChange={handleChange}
                          className="bg-brand-bg/80 border border-brand-border rounded px-4 py-3 text-sm text-brand-text focus:outline-none focus:border-brand-gold transition-colors duration-300"
                          placeholder="e.g. rahul@example.com"
                        />
                      </div>
                    </div>

                    {/* Space Type Select */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="spaceType" className="text-xs text-brand-text-muted uppercase tracking-wider font-semibold">
                        Space Classification
                      </label>
                      <select
                        id="spaceType"
                        name="spaceType"
                        value={formState.spaceType}
                        onChange={handleChange}
                        className="bg-brand-bg/80 border border-brand-border rounded px-4 py-3 text-sm text-brand-text focus:outline-none focus:border-brand-gold transition-colors duration-300 appearance-none"
                      >
                        <option value="Residential">Residential Design</option>
                        <option value="Commercial">Commercial/Corporate</option>
                        <option value="Furniture">Bespoke Furniture Curation</option>
                        <option value="Consultation">General Inquiry</option>
                      </select>
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="message" className="text-xs text-brand-text-muted uppercase tracking-wider font-semibold">
                        Project Brief
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows="4"
                        value={formState.message}
                        onChange={handleChange}
                        className="bg-brand-bg/80 border border-brand-border rounded px-4 py-3 text-sm text-brand-text focus:outline-none focus:border-brand-gold transition-colors duration-300 resize-none"
                        placeholder="Tell us about the space you want to curate..."
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="gold-button mt-2 py-4 px-6 rounded text-sm font-semibold tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 transition-opacity"
                    >
                      {loading ? (
                        <span>Sending Request...</span>
                      ) : (
                        <>
                          <span>Submit Brief</span> <Send size={14} />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-message"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    <CheckCircle className="text-brand-gold mb-6" size={64} />
                    <h3 className="font-display text-2xl font-bold text-brand-text mb-3">
                      Brief Received
                    </h3>
                    <p className="text-brand-text-muted text-sm font-light max-w-sm leading-relaxed mb-8">
                      Thank you for contacting Idinoro. Our lead curator will review your project parameters and reach out within 24 hours.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="gold-button-outline px-6 py-2 rounded text-xs uppercase tracking-widest font-semibold"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
