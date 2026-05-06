import React from 'react';
import { CheckCircle2, ShieldAlert, Building2, Phone, Mail, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { motion } from 'framer-motion';

const Insurance = () => {
  const networks = [
    'Blue Cross Blue Shield',
    'UnitedHealthcare',
    'Aetna Health',
    'Cigna Global',
    'Humana Group',
    'Medicare Platinum',
    'Medicaid Standard',
    'Kaiser Permanente',
    'Molina Healthcare',
    'WellCare Plus',
    'Centene Corp',
    'Oscar Health'
  ];

  return (
    <div className="container mx-auto px-4 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-black tracking-widest text-primary bg-primary/10 rounded-full uppercase">
            Financial Access
          </span>
          <h2 className="text-4xl md:text-6xl font-serif font-black text-foreground mb-6">
            Accepted Networks
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            We work with all major national and regional insurance providers to ensure quality healthcare is accessible to our community.
          </p>
        </div>

        <div className="bg-background rounded-[3rem] p-10 md:p-16 shadow-[0_32px_64px_-15px_rgba(0,0,0,0.05)] border border-muted/50">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            <div className="lg:col-span-7">
              <h4 className="text-2xl font-black mb-10 flex items-center gap-3">
                <Building2 className="text-primary" /> Preferred Providers
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {networks.map((network, idx) => (
                  <motion.div 
                    key={network}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="flex items-center gap-3 p-4 bg-muted/30 rounded-2xl border border-transparent hover:border-primary/20 hover:bg-white transition-all group"
                  >
                    <div className="w-2 h-2 rounded-full bg-primary group-hover:scale-150 transition-transform"></div>
                    <span className="font-bold text-muted-foreground group-hover:text-foreground transition-colors">{network}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-primary p-10 rounded-[2.5rem] text-primary-foreground shadow-2xl shadow-primary/20">
                <h4 className="text-2xl font-black mb-6 flex items-center gap-3">
                  <ShieldAlert size={28} /> Network Check
                </h4>
                <p className="text-primary-foreground/90 font-medium leading-relaxed mb-10">
                  Don't see your specific plan? Our billing specialists can perform a real-time eligibility check for your provider.
                </p>
                <div className="space-y-4 mb-10">
                  <div className="flex justify-between items-center py-4 border-b border-primary-foreground/20">
                    <span className="text-sm font-black uppercase tracking-widest opacity-80">Billing Desk</span>
                    <span className="text-lg font-black">1-800-ELIGIBILITY</span>
                  </div>
                  <div className="flex justify-between items-center py-4">
                    <span className="text-sm font-black uppercase tracking-widest opacity-80">Help Desk</span>
                    <span className="text-lg font-black">Verify@Medicare.com</span>
                  </div>
                </div>
                <Button className="w-full h-14 bg-white text-primary hover:bg-white/90 rounded-2xl font-black shadow-xl">
                  Contact Billing Team
                </Button>
              </div>
            </div>
          </div>
          
          <div className="mt-16 pt-10 border-t border-muted/50 text-center">
            <p className="text-xs text-muted-foreground font-black uppercase tracking-widest max-w-2xl mx-auto leading-loose">
              * Coverage vary by plan. Medicare Hospital suggests verifying specific benefits with your carrier at least 48 hours prior to clinical appointments.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Insurance;