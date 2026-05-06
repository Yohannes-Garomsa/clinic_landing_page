import React, { useState, useEffect } from 'react';
import { Phone, Calendar, Menu, X, HeartPulse } from 'lucide-react';
import { Button } from './ui/button';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Doctors', href: '#doctors' },
    { name: 'Virtual Care', href: '#virtual' },
    { name: 'Health Blog', href: '#blog' },
    { name: 'Insurance', href: '#insurance' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-background/90 backdrop-blur-xl border-b border-primary/10 shadow-sm py-3' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8 flex items-center justify-between">
        <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="bg-primary p-2 rounded-xl shadow-lg shadow-primary/20 transition-transform duration-300 group-hover:scale-110">
            <HeartPulse className="text-primary-foreground h-6 w-6" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-foreground">
            Medi<span className="text-primary">Care</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-6">
          <div className="flex flex-col items-end border-r border-muted pr-6">
            <span className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground">Emergency 24/7</span>
            <a href="tel:1-800-MEDICARE" className="text-sm font-black text-destructive hover:opacity-80 transition-opacity flex items-center gap-1.5">
              <Phone size={14} className="animate-pulse" /> 1-800-MEDICAL
            </a>
          </div>
          <Button 
            className="rounded-full px-6 font-bold shadow-md hover:shadow-lg transition-all"
            onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <Calendar className="mr-2 h-4 w-4" /> Book Now
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden p-2 text-foreground hover:bg-muted rounded-lg transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden bg-background border-b border-primary/10 absolute w-full shadow-2xl"
          >
            <div className="container mx-auto px-4 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="text-xl font-bold text-foreground py-2 border-b border-muted/50 last:border-0 hover:text-primary transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 flex flex-col gap-5">
                 <div className="flex items-center gap-3 text-destructive font-black text-lg p-4 bg-destructive/5 rounded-2xl border border-destructive/10">
                  <Phone size={22} className="animate-pulse" /> Emergency: 1-800-MEDICAL
                </div>
                <Button 
                  size="lg"
                  className="w-full rounded-2xl font-bold py-6" 
                  onClick={() => {
                    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
                    setIsMobileMenuOpen(false);
                  }}
                >
                  <Calendar className="mr-2 h-5 w-5" /> Book Appointment
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;