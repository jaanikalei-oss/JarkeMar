import { motion } from 'motion/react';

export default function About() {
  return (
    <div className="bg-brand-offwhite min-h-screen">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2">
        <div className="relative h-[400px] lg:h-screen">
          <img
            src="https://api.studios.google/worker/image/input_file_0.png"
            alt="Hand-drawn artwork by Jaanika"
            className="w-full h-full object-cover lg:fixed lg:w-1/2 lg:top-0 lg:left-0"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="py-24 px-8 lg:px-24 lg:py-48 bg-brand-offwhite">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <p className="text-brand-gold font-sans font-bold uppercase tracking-[0.4em] text-[10px] mb-10">The Story of JarkeMar</p>
            <h1 className="text-6xl md:text-8xl mb-16 tracking-tight leading-none">Artistry & <br/><span className="italic">Soul</span></h1>
            
            <div className="space-y-10 text-xl font-serif italic leading-relaxed text-brand-ink/80">
              <p>
                "I want to be a mosaic."
              </p>
              <p>
                From a young age, I have known and longed to be part of something beautiful and sincere. 
                JarkeMar Designs is my mosaic—a collection of scattered art worlds brought together 
                through leather, acrylics, and intent.
              </p>
              
              <div className="pt-16 not-italic font-sans">
                <h3 className="text-brand-ink uppercase tracking-widest text-xs mb-8 font-bold">Education & Certificates</h3>
                <ul className="space-y-6 text-[11px] uppercase tracking-[0.4em] border-l lux-border pl-8 opacity-70">
                  <li>2020 – 2026 — Pallas University of Applied Sciences, Leather Design</li>
                  <li>2017 – 2020 — Tallinn Art Gymnasium in Designs</li>
                </ul>
              </div>

              <div className="pt-12 not-italic font-sans">
                <h3 className="text-brand-ink uppercase tracking-widest text-xs mb-8 font-bold">Exhibitions & Milestones</h3>
                <ul className="space-y-6 text-[11px] uppercase tracking-[0.4em] border-l lux-border pl-8 opacity-70">
                  <li>2022 — "Luues lugu" / Creating the Story, Pallas</li>
                  <li>2018 — "Delectus" / Personal Exhibition</li>
                  <li>2018 — "Audentes Fortuna iuvat" / Personal Exhibition</li>
                  <li>2016 — "Kritseldused" / Doodlings, Personal Exhibition</li>
                </ul>
              </div>

              <div className="pt-12 not-italic font-sans">
                <h3 className="text-brand-ink uppercase tracking-widest text-xs mb-6 font-bold">Our Philosophy</h3>
                <ul className="space-y-6 text-[11px] uppercase tracking-[0.4em] border-l lux-border pl-8 opacity-70">
                  <li>— Ihsan: The Pursuit of Excellence</li>
                  <li>— Materiality with Spirit</li>
                  <li>— Traditional roots, modern form</li>
                </ul>
              </div>

              <div className="pt-32 not-italic font-sans">
                <h3 className="text-brand-ink uppercase tracking-widest text-xs mb-10 font-bold">Connect with the Atelier</h3>
                <form className="space-y-10 max-w-lg">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.4em] mb-4 opacity-50 font-bold">Name</label>
                    <input type="text" className="w-full bg-transparent border-b lux-border pb-3 outline-none focus:border-brand-gold transition-colors text-sm" />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.4em] mb-4 opacity-50 font-bold">Email Address</label>
                    <input type="email" className="w-full bg-transparent border-b lux-border pb-3 outline-none focus:border-brand-gold transition-colors text-sm" />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.4em] mb-4 opacity-50 font-bold">Your Inquiry</label>
                    <textarea rows={4} className="w-full bg-transparent border-b lux-border pb-3 outline-none focus:border-brand-gold transition-colors text-sm" />
                  </div>
                  <button className="bg-brand-ink text-brand-offwhite font-bold uppercase text-[11px] tracking-[0.5em] px-16 py-5 hover:opacity-80 transition-opacity">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
