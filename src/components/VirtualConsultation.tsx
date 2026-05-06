import React from 'react';
import { Button } from './ui/button';
import { Video, Globe, Shield, Laptop, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const VirtualConsultation = () => {
  return (
    <div className="container mx-auto px-4 lg:px-8">
      <div className="bg-slate-900 rounded-[3rem] overflow-hidden relative border border-slate-800 shadow-2xl">
        {/* Subtle background glow */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/10 blur-[120px] pointer-events-none"></div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 relative z-10">
          <div className="p-10 md:p-20 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 text-xs font-black text-primary bg-primary/10 rounded-full border border-primary/20 uppercase tracking-widest">
                <Video size={14} className="animate-pulse" /> Telehealth Certified
              </div>
              <h3 className="text-4xl md:text-6xl font-serif font-black text-white mb-8 leading-tight">
                Global Care <span className="text-primary italic">Without</span> Borders
              </h3>
              <p className="text-xl text-slate-400 mb-12 leading-relaxed">
                Experience clinical-grade healthcare from your smartphone or laptop. Secure, private, and available 24/7 for our registered patients.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
                {[
                  { icon: Globe, title: "Global Access", desc: "Consult from anywhere" },
                  { icon: Shield, title: "Secure & Private", desc: "HIPAA-compliant video" },
                  { icon: Laptop, title: "Multi-Platform", desc: "Web, iOS & Android" },
                  { icon: CheckCircle2, title: "Instant Scripts", desc: "Digital prescriptions" }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="bg-slate-800 p-3 rounded-2xl text-primary border border-slate-700">
                      <item.icon size={22} />
                    </div>
                    <div>
                      <h4 className="font-black text-white text-base">{item.title}</h4>
                      <p className="text-sm text-slate-500 font-medium">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-5">
                <Button size="lg" className="h-16 px-10 text-lg rounded-2xl font-black shadow-2xl shadow-primary/25 group">
                  Start Virtual Visit <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button size="lg" variant="outline" className="h-16 px-10 text-lg rounded-2xl font-black border-slate-700 text-white hover:bg-slate-800">
                  Patient Guide
                </Button>
              </div>
            </motion.div>
          </div>
          
          <div className="relative h-[500px] lg:h-auto overflow-hidden group">
            <img 
              src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/a65f069e-b60c-44c9-bc30-9ba5efcad82e/virtual-consultation-hero-c3693f15-1777668203477.webp" 
              alt="Advanced Telemedicine Platform" 
              className="w-full h-full object-cover grayscale-[0.2] transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-transparent to-transparent hidden lg:block"></div>
            
            {/* Real-time status indicator */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, type: "spring" }}
              className="absolute bottom-10 left-10 right-10 md:left-auto md:right-10 bg-white/10 backdrop-blur-2xl p-6 rounded-[2rem] border border-white/10 shadow-2xl max-w-[320px]"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-12 h-12 rounded-full border-2 border-primary overflow-hidden">
                      <img src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/a65f069e-b60c-44c9-bc30-9ba5efcad82e/dr-james-wilson-6a1876e7-1777668201130.webp" alt="Doctor" className="w-full h-full object-cover" />
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-slate-900 animate-pulse"></div>
                  </div>
                  <div>
                    <div className="font-black text-white text-sm">Dr. James Wilson</div>
                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Cardiology Specialist</div>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: "65%" }}
                    transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
                    className="h-full bg-primary"
                  ></motion.div>
                </div>
                <div className="flex justify-between text-[10px] text-slate-400 font-black uppercase tracking-tighter">
                  <span>Connection: Secure</span>
                  <span>Latency: 12ms</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VirtualConsultation;