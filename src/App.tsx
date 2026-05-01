import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import Journal from './pages/Journal';
import About from './pages/About';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/journal" element={<Journal />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <footer className="py-12 border-t lux-border bg-brand-offwhite text-center">
          <div className="max-w-7xl mx-auto px-6">
            <p className="font-serif text-xl tracking-widest uppercase mb-4">JarkeMar Designs</p>
            <p className="text-xs text-brand-ink/50 uppercase tracking-[0.2em]">
              Elegant & Purposeful Craftsmanship
            </p>
            <div className="mt-8 text-[10px] text-brand-ink/40 uppercase tracking-widest">
              © {new Date().getFullYear()} JarkeMar Designs. All rights reserved.
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}
