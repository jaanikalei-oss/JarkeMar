import { motion } from 'motion/react';
import { JOURNAL_ENTRIES, POEMS } from '../data';
import { useState } from 'react';

export default function Journal() {
  const [activeTab, setActiveTab] = useState<'Studies' | 'Poems'>('Studies');

  // Group by chapter
  const studiesChapters = Array.from(new Set(JOURNAL_ENTRIES.map(e => e.chapter)));
  const poemsChapters = Array.from(new Set(POEMS.map(p => p.chapter)));

  return (
    <div className="pt-20 pb-32 px-6 lg:px-12 bg-brand-offwhite min-h-screen">
      <div className="max-w-5xl mx-auto">
        <header className="mb-32 text-center">
          <p className="text-brand-gold font-sans font-bold uppercase tracking-[0.5em] text-[10px] mb-6">The JarkeMar Chronicles</p>
          <h1 className="text-6xl md:text-9xl italic leading-none mb-16">The Journal</h1>
          
          <div className="flex justify-center space-x-12 border-b lux-border pb-8">
            <button 
              onClick={() => setActiveTab('Studies')}
              className={`text-[11px] font-sans font-bold uppercase tracking-[0.3em] transition-all relative ${activeTab === 'Studies' ? 'text-brand-ink' : 'opacity-30'}`}
            >
              Islamic Studies
              {activeTab === 'Studies' && <motion.div layoutId="tabUnderline" className="absolute -bottom-8 left-0 right-0 h-[2px] bg-brand-gold" />}
            </button>
            <button 
              onClick={() => setActiveTab('Poems')}
              className={`text-[11px] font-sans font-bold uppercase tracking-[0.3em] transition-all relative ${activeTab === 'Poems' ? 'text-brand-ink' : 'opacity-30'}`}
            >
              Verses & Poems
              {activeTab === 'Poems' && <motion.div layoutId="tabUnderline" className="absolute -bottom-8 left-0 right-0 h-[2px] bg-brand-gold" />}
            </button>
          </div>
        </header>

        {activeTab === 'Studies' && (
          <div className="space-y-48">
            {studiesChapters.map((chapter) => (
              <div key={chapter}>
                <h2 className="text-[10px] font-sans font-bold uppercase tracking-[0.6em] text-brand-gold mb-24 text-center">— {chapter} —</h2>
                <div className="space-y-32">
                  {JOURNAL_ENTRIES.filter(e => e.chapter === chapter).map((entry) => (
                    <motion.article
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8 }}
                      key={entry.id}
                    >
                      <div className="flex items-center space-x-8 text-[11px] font-sans font-bold uppercase tracking-widest mb-10 border-b lux-border pb-6 opacity-60">
                        <span className="text-brand-gold">{entry.category}</span>
                        <span className="text-brand-ink/20">—</span>
                        <span>{entry.date}</span>
                      </div>
                      
                      <h3 className="text-4xl md:text-7xl mb-10 tracking-tight leading-tight hover:opacity-50 transition-opacity cursor-pointer">
                        {entry.title}
                      </h3>
                      
                      <p className="text-xl md:text-3xl text-brand-ink/70 leading-relaxed font-serif italic mb-12 max-w-4xl">
                        {entry.excerpt}
                      </p>
                      
                      <button className="text-[11px] font-sans font-bold uppercase tracking-[0.3em] border-b border-brand-ink pb-2 hover:text-brand-gold hover:border-brand-gold transition-all">
                        Read Full Study
                      </button>
                    </motion.article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'Poems' && (
          <div className="space-y-48">
            {poemsChapters.map((chapter) => (
              <div key={chapter}>
                <h2 className="text-[10px] font-sans font-bold uppercase tracking-[0.6em] text-brand-gold mb-24 text-center">— {chapter} —</h2>
                <div className="space-y-48">
                  {POEMS.filter(p => p.chapter === chapter).map((poem) => (
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5 }}
                      key={poem.id}
                      className="text-center max-w-2xl mx-auto"
                    >
                      <h3 className="text-3xl mb-12 italic text-brand-ink font-serif tracking-wide">{poem.title}</h3>
                      <div className="whitespace-pre-line text-2xl md:text-4xl font-serif text-brand-ink/80 leading-[2] italic">
                        {poem.content}
                      </div>
                      <div className="mt-16 text-[11px] font-sans font-bold uppercase tracking-[0.4em] opacity-30">
                        {poem.date}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
