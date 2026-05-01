import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data';

export default function Home() {
  const featured = PRODUCTS.slice(0, 2);

  return (
    <div className="relative min-h-screen bg-brand-offwhite">
      {/* Subtle Vertical Detail */}
      <div className="fixed right-10 top-1/2 -translate-y-1/2 z-0 hidden xl:flex flex-col gap-12 items-center pointer-events-none">
        <div className="h-32 w-[1px] bg-brand-ink/10"></div>
        <div className="[writing-mode:vertical-rl] text-[9px] uppercase tracking-[0.4em] opacity-40 select-none text-brand-ink">
          Handmade in the Atelier — Est. 2024
        </div>
        <div className="h-32 w-[1px] bg-brand-ink/10"></div>
      </div>

      <div className="max-w-7xl mx-auto border-x lux-border min-h-screen">
        {/* Main Content Grid */}
        <div className="grid grid-cols-12 min-h-[calc(100vh-6rem)]">
          
          {/* Left Section: Hero Visual */}
          <div className="col-span-12 lg:col-span-7 p-12 lg:p-16 flex flex-col justify-between border-b lg:border-b-0 lg:border-r lux-border">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              <h1 className="text-6xl md:text-8xl lg:text-9xl leading-[0.85] tracking-tight mb-8">
                The Soul of <br/><span className="italic">Fine Leather</span>
              </h1>
              <p className="text-lg md:text-xl max-w-md italic opacity-80 leading-relaxed font-serif">
                Bespoke craftsmanship aligned with Islamic principles of excellence (Ihsan) and timeless geometry.
              </p>
            </motion.div>
            
            {/* Feature Image with Unique Geometry */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.2 }}
              className="relative w-full h-[300px] md:h-[450px] bg-brand-accent rounded-tl-[120px] rounded-br-[120px] overflow-hidden flex items-center justify-center border lux-border mt-16"
            >
              <img
                src="https://images.unsplash.com/photo-1547984602-404003438110?q=80&w=2560&auto=format&fit=crop"
                alt="Leather Craft"
                className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_#2D241E_1px,_transparent_1px)] bg-[length:24px_24px]"></div>
              <div className="text-center z-10 p-6 bg-brand-offwhite/40 backdrop-blur-md rounded-2xl border lux-border">
                <span className="text-[10px] font-sans font-bold uppercase tracking-[0.5em] block mb-2 opacity-60">Featured Work</span>
                <h3 className="text-2xl md:text-3xl">Hand-Stitched Suede Satchel</h3>
                <Link to="/portfolio" className="mt-4 inline-block text-[10px] font-sans font-bold uppercase tracking-widest border-b border-brand-ink pb-1 hover:opacity-50 transition-opacity">
                  View Portfolio
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Right Section: Journal & Art Mix */}
          <div className="col-span-12 lg:col-span-5 flex flex-col">
            
            {/* Journal Section */}
            <div className="p-12 lg:p-16 border-b lux-border bg-white/30 backdrop-blur-sm flex-grow flex flex-col justify-center">
              <span className="text-[10px] font-sans font-bold uppercase tracking-[0.4em] text-brand-gold block mb-6">Islamic Studies Journal</span>
              <h2 className="text-3xl md:text-4xl mb-4 leading-tight">On the Symmetry of Divine Creation</h2>
              <p className="text-base opacity-70 leading-relaxed mb-8 font-serif italic">
                In every hide, there is a story of existence. Our latest entry explores the philosophical intersection of physical material and spiritual intent through the lens of traditional geometry.
              </p>
              <Link to="/journal" className="text-xs font-sans uppercase tracking-[0.2em] underline underline-offset-8 decoration-brand-gold/40 hover:text-brand-gold transition-colors">
                Read the Full Entry
              </Link>
            </div>

            {/* Art Portfolio Sneak Peek */}
            <div className="p-12 lg:p-16 flex-grow bg-brand-offwhite">
              <span className="text-[10px] font-sans font-bold uppercase tracking-[0.4em] text-brand-gold block mb-10">Fine Art & Poetry</span>
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="aspect-square bg-brand-accent rounded-full flex items-center justify-center text-[10px] italic border lux-border text-center p-4">
                    Acrylic <br/>Studies
                  </div>
                  <p className="text-[10px] font-sans uppercase tracking-widest text-center font-bold opacity-60">Paintings</p>
                </div>
                <div className="space-y-4">
                  <div className="aspect-square bg-brand-emerald text-brand-offwhite p-6 flex flex-col justify-center items-center text-center">
                    <p className="text-[11px] leading-relaxed italic font-serif">
                      "Beauty is the splendor of Truth, reflecting the Infinite in every stitch."
                    </p>
                  </div>
                  <p className="text-[10px] font-sans uppercase tracking-widest text-center font-bold opacity-60">Poetry</p>
                </div>
              </div>
            </div>

            {/* Portfolio Mini-CTA */}
            <Link to="/portfolio" className="bg-brand-emerald text-brand-offwhite p-10 flex justify-between items-center group overflow-hidden relative">
              <div className="absolute inset-0 bg-white/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
              <div className="relative z-10">
                <p className="text-[10px] font-sans font-bold uppercase tracking-widest opacity-60 mb-2">Featured Project</p>
                <p className="text-2xl font-serif">Geometric Portfolio Folder</p>
              </div>
              <div className="w-14 h-14 rounded-full border border-brand-offwhite/30 flex items-center justify-center text-2xl group-hover:bg-brand-offwhite group-hover:text-brand-emerald transition-all duration-300 relative z-10">
                →
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
