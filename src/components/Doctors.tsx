import React from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Star, Linkedin, Mail, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const doctors = [
  {
    name: 'Dr. James Wilson',
    specialty: 'Senior Cardiologist',
    experience: '15+ Years',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/a65f069e-b60c-44c9-bc30-9ba5efcad82e/dr-james-wilson-6a1876e7-1777668201130.webp',
    rating: 4.9,
    bio: 'Specializes in interventional cardiology and advanced heart failure management with a focus on minimally invasive procedures.'
  },
  {
    name: 'Dr. Sarah Chen',
    specialty: 'Head of Pediatrics',
    experience: '12+ Years',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/a65f069e-b60c-44c9-bc30-9ba5efcad82e/dr-sarah-chen-c80784c3-1777668200191.webp',
    rating: 5.0,
    bio: 'Dedicated to providing holistic and compassionate care for infants and children, ensuring a healthy foundation for life.'
  },
  {
    name: 'Dr. Michael Ross',
    specialty: 'Orthopedic Surgeon',
    experience: '18+ Years',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/a65f069e-b60c-44c9-bc30-9ba5efcad82e/dr-michael-ross-1a8663e1-1777668201096.webp',
    rating: 4.8,
    bio: 'World-renowned expert in sports medicine and robotic-assisted joint replacement surgeries for active lifestyles.'
  },
  {
    name: 'Dr. Elena Rodriguez',
    specialty: 'Dermatology Chief',
    experience: '10+ Years',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/a65f069e-b60c-44c9-bc30-9ba5efcad82e/dr-elena-rodriguez-efde3dd1-1777668200789.webp',
    rating: 4.9,
    bio: 'Focuses on clinical dermatology and advanced skin rejuvenation using state-of-the-art laser technology and treatments.'
  }
];

const Doctors = () => {
  return (
    <div className="container mx-auto px-4 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div className="max-w-2xl">
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-black tracking-widest text-primary bg-primary/10 rounded-full uppercase">
            Expert Team
          </span>
          <h2 className="text-4xl md:text-6xl font-serif font-black text-foreground mb-6">
            Meet Our Specialists
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Our board-certified physicians are leaders in their fields, committed to clinical excellence and patient-centered care.
          </p>
        </div>
        <Button variant="outline" className="hidden md:flex rounded-2xl h-14 px-8 border-2 font-bold group">
          View Medical Directory <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {doctors.map((doctor, index) => (
          <motion.div
            key={doctor.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <Card className="group overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-500 rounded-[2rem] bg-background">
              <div className="relative aspect-[4/5] overflow-hidden">
                <img 
                  src={doctor.image} 
                  alt={doctor.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                  <div className="flex gap-4">
                    <button className="bg-white/90 hover:bg-white p-3 rounded-2xl transition-all hover:scale-110 shadow-lg">
                      <Linkedin size={20} className="text-primary" />
                    </button>
                    <button className="bg-white/90 hover:bg-white p-3 rounded-2xl transition-all hover:scale-110 shadow-lg">
                      <Mail size={20} className="text-primary" />
                    </button>
                  </div>
                </div>
                <div className="absolute top-6 right-6 flex items-center gap-1.5 bg-background/90 backdrop-blur-md text-foreground px-3 py-1.5 rounded-full text-xs font-black shadow-lg">
                  <Star size={14} className="fill-yellow-500 text-yellow-500" /> {doctor.rating}
                </div>
              </div>
              <CardContent className="p-8">
                <div className="mb-4">
                  <h4 className="font-black text-2xl group-hover:text-primary transition-colors">{doctor.name}</h4>
                  <p className="text-sm text-primary font-bold uppercase tracking-widest mt-1">{doctor.specialty}</p>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 mb-6">
                  {doctor.bio}
                </p>
                <div className="pt-6 border-t border-muted/50 flex justify-between items-center">
                  <span className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">{doctor.experience} Experience</span>
                  <Button variant="link" className="h-auto p-0 text-[10px] font-black uppercase tracking-widest text-primary hover:no-underline hover:opacity-70">
                    Full Profile
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-12 md:hidden">
        <Button variant="outline" className="w-full rounded-2xl h-14 border-2 font-bold">View Directory</Button>
      </div>
    </div>
  );
};

export default Doctors;