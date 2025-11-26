'use client';

import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/services', label: 'Services' },
    { href: '/about', label: 'About' },
  ];

  return (
    <nav className="bg-emerald-900 text-white sticky top-8 z-40 shadow-lg border-b border-gold-400/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo Area */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-xl md:text-2xl font-serif text-gold-400 tracking-wider font-bold hover:text-gold-300 transition-colors">
              EMERALD HOUSE
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => (
              <Link 
                key={link.href}
                href={link.href} 
                className="text-sm lg:text-base text-cream hover:text-gold-400 px-3 lg:px-4 py-2 rounded transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
            <div className="ml-2 lg:ml-4">
              <Link 
                href="/contact" 
                className="bg-gold-400 text-emerald-900 px-4 lg:px-6 py-2 rounded-full hover:bg-white transition-all duration-300 font-semibold text-sm lg:text-base hover:shadow-lg hover:scale-105"
              >
                Book Now
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="text-gold-400 hover:text-white p-2 rounded transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-emerald-800 border-t border-gold-400/20 animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link 
                key={link.href}
                href={link.href} 
                onClick={() => setIsOpen(false)} 
                className="block px-4 py-3 rounded hover:bg-emerald-900 text-gold-400 hover:text-gold-300 transition-colors text-base"
              >
                {link.label}
              </Link>
            ))}
            <Link 
              href="/contact" 
              onClick={() => setIsOpen(false)} 
              className="block w-full mt-3 bg-gold-400 text-emerald-900 px-4 py-3 rounded-full hover:bg-white transition-all duration-300 font-semibold text-center text-base"
            >
              Book Appointment
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}