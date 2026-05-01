import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Journal', path: '/journal' },
    { name: 'About', path: '/about' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-brand-offwhite/90 backdrop-blur-md border-b lux-border">
      <div className="max-w-7xl mx-auto px-12">
        <div className="flex justify-between items-center h-24">
          <div className="flex-shrink-0">
            <Link to="/" className="text-xs font-sans font-bold tracking-[0.3em] text-brand-ink uppercase">
              JarkeMar <span className="font-light opacity-60">Designs</span>
            </Link>
          </div>
          
          <div className="hidden md:flex space-x-10">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`text-[11px] font-sans uppercase tracking-[0.2em] transition-opacity hover:opacity-50 ${
                  location.pathname === item.path ? 'underline underline-offset-8 opacity-100' : 'opacity-70'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center space-x-6">
            <div className="md:hidden">
              <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-brand-ink">
                {isOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-brand-offwhite border-b lux-border px-6 pt-2 pb-6 space-y-4"
        >
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className="block text-xs uppercase tracking-widest py-2"
            >
              {item.name}
            </Link>
          ))}
        </motion.div>
      )}
    </nav>
  );
}
