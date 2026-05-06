import React from 'react';
import { HeartPulse, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, ArrowRight, ExternalLink } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-200 pt-32 pb-12 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute bottom-0 right-0 w-1/3 h-1/2 bg-primary/5 blur-[120px] pointer-events-none"></div>
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Emergency Alert Bar */}
        <div className="bg-destructive rounded-[2.5rem] p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-10 mb-24 shadow-2xl shadow-destructive/20 group hover:scale-[1.01] transition-transform duration-500">
          <div className="flex items-center gap-8 text-center md:text-left">
            <div className="w-20 h-20 bg-white/20 rounded-3xl flex items-center justify-center text-white shrink-0 shadow-inner backdrop-blur-md">
              <Phone size={36} className="animate-pulse" />
            </div>
            <div>
              <h4 className="text-3xl font-serif font-black text-white mb-2">Emergency Department</h4>
              <p className="text-white/80 text-lg font-medium">Critical care available 24/7. Response time under 5 minutes.</p>
            </div>
          </div>
          <a 
            href="tel:911" 
            className="px-12 py-5 bg-white text-destructive font-black text-xl rounded-2xl transition-all shadow-2xl hover:bg-slate-50 flex items-center gap-3"
          >
            Call 911 Now
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 mb-24">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-10">
            <div className="flex items-center gap-3">
              <div className="bg-primary p-2.5 rounded-xl shadow-lg shadow-primary/20">
                <HeartPulse className="text-primary-foreground h-8 w-8" />
              </div>
              <span className="text-3xl font-serif font-black tracking-tight text-white">Medi<span className="text-primary italic">Care</span></span>
            </div>
            <p className="text-slate-400 text-lg leading-relaxed font-medium">
              A legacy of clinical excellence. We provide comprehensive healthcare solutions powered by medical innovation and deep empathy for our community.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, idx) => (
                <button key={idx} className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-primary transition-all duration-300 text-slate-400 hover:text-white group">
                  <Icon size={20} className="group-hover:scale-110 transition-transform" />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-black uppercase tracking-[0.2em] text-primary mb-10">Care Services</h4>
            <ul className="space-y-6">
              {['Cardiology', 'Pediatrics', 'Neurology', 'Diagnostics', 'Virtual Visit', 'Emergency'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-slate-400 hover:text-white transition-all font-bold flex items-center gap-2 group text-base">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-800 group-hover:bg-primary transition-colors"></span> {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-black uppercase tracking-[0.2em] text-primary mb-10">Global HQ</h4>
            <ul className="space-y-8">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-primary shrink-0">
                  <MapPin size={18} />
                </div>
                <span className="text-slate-400 font-medium text-lg">123 Health Ave, Medical District, NY 10001, USA</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-primary shrink-0">
                  <Phone size={18} />
                </div>
                <span className="text-slate-400 font-bold text-lg">1-800-MEDICAL</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-primary shrink-0">
                  <Mail size={18} />
                </div>
                <span className="text-slate-400 font-bold text-lg">admin@medicare.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-black uppercase tracking-[0.2em] text-primary mb-10">Newsletter</h4>
            <p className="text-slate-400 mb-8 text-base font-medium">Join our clinical network for monthly health breakthroughs and wellness protocols.</p>
            <div className="flex flex-col gap-4">
              <Input 
                placeholder="Medical Email" 
                className="h-14 bg-slate-900 border-slate-800 text-white placeholder:text-slate-600 focus-visible:ring-primary rounded-2xl font-bold"
              />
              <Button className="w-full h-14 rounded-2xl font-black shadow-xl shadow-primary/20">
                Subscribe <ExternalLink size={16} className="ml-2" />
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-8 text-xs font-black uppercase tracking-widest text-slate-500">
          <p>© 2024 Medicare International Health System. All rights reserved.</p>
          <div className="flex gap-10">
            <a href="#" className="hover:text-primary transition-colors">Privacy Rights</a>
            <a href="#" className="hover:text-primary transition-colors">Accessibility</a>
            <a href="#" className="hover:text-primary transition-colors">Governance</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;