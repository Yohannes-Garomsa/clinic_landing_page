import React from 'react';
import { Button } from './ui/button';
import { ArrowRight, ShieldCheck, Clock, Award, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <div className="relative min-h-[95vh] flex items-center overflow-hidden pt-20">
      {/* Background Image with Professional Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/a65f069e-b60c-44c9-bc30-9ba5efcad82e/hero-background-aa312812-1777668200007.webp" 
          alt="Modern Hospital Architecture" 
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-background bg-muted overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="Patient" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <span className="px-3 py-1 text-xs font-bold tracking-wider text-primary bg-primary/10 rounded-full border border-primary/20 flex items-center gap-1.5 uppercase">
                <Star size={12} className="fill-primary" /> Trusted by 50k+ Patients
              </span>
            </div>

            <h1 className="text-6xl md:text-8xl font-serif font-black tracking-tight text-foreground mb-8 leading-[1.05]">
              Modern <span className="text-primary italic">Excellence</span> in Healthcare.
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed max-w-xl">
              Experience world-class medical services with a team of specialists dedicated to your well-being and long-term vitality.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 mb-16">
              <Button size="lg" className="h-16 px-10 text-lg rounded-2xl font-bold shadow-xl shadow-primary/25 group" onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}>
                Book Appointment <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="h-16 px-10 text-lg rounded-2xl font-bold border-2" onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}>
                Our Services
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-10 border-t border-muted/50">
              {[
                { icon: ShieldCheck, title: "Safe & Secure", desc: "Certified Facility" },
                { icon: Clock, title: "24/7 Service", desc: "Always Available" },
                { icon: Award, title: "Top Specialists", desc: "Board Certified" }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 group">
                  <div className="p-3 bg-primary/5 rounded-2xl text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    <item.icon size={26} />
                  </div>
                  <div>
                    <div className="font-black text-foreground">{item.title}</div>
                    <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero;