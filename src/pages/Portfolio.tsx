import { motion } from 'motion/react';
import { PRODUCTS } from '../data';

export default function Portfolio() {
  const artPieces = PRODUCTS.filter(p => p.category === 'Acrylic' || p.category === 'Drawing' || p.category === 'Ceramic');

  return (
    <div className="pt-20 pb-32 px-6 lg:px-12 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="mb-32 text-center">
          <h1 className="text-6xl md:text-8xl mb-8 tracking-tight">The Portfolio</h1>
          <p className="text-brand-gold font-sans font-bold uppercase tracking-[0.4em] text-[10px]">A survey of artistic exploration</p>
        </header>

        <div className="grid md:grid-cols-2 gap-x-24 gap-y-48">
          {artPieces.map((piece, index) => (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              key={piece.id}
              className={`${index % 2 === 1 ? 'md:mt-48' : ''}`}
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-brand-accent mb-10 border lux-border rounded-lg shadow-sm">
                <img
                  src={piece.image}
                  alt={piece.title}
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-brand-gold font-sans font-bold uppercase tracking-[0.3em] text-[11px] mb-4">{piece.category}</p>
              <h2 className="text-4xl mb-6 italic leading-none">{piece.title}</h2>
              <p className="text-lg text-brand-ink/60 font-serif italic max-w-md leading-relaxed">
                {piece.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
