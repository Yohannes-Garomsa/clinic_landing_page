import React from 'react';
import { Card, CardContent } from './ui/card';
import { Quote, Star, ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    name: 'Robert Johnson',
    role: 'Cardiac Patient',
    content: 'The clinical precision and emotional support I received from Dr. Wilson was transformative. The facility feels more like a wellness center than a hospital.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/100?img=12'
  },
  {
    name: 'Emily Davis',
    role: 'Family Medicine',
    content: 'Dr. Chen has been our pediatrician for years. Her evidence-based approach combined with genuine warmth makes every visit a positive experience for my children.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/100?img=32'
  },
  {
    name: 'Michael Thompson',
    role: 'Virtual Care User',
    content: 'The digital patient portal is incredibly intuitive. I managed my entire post-op follow-up from home with the same level of care as an in-patient.',
    rating: 4,
    avatar: 'https://i.pravatar.cc/100?img=11'
  }
];

const Testimonials = () => {
  return (
    <div className="container mx-auto px-4 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-20">
        <span className="inline-block px-4 py-1.5 mb-6 text-xs font-black tracking-widest text-primary bg-primary/10 rounded-full uppercase">
          Patient Voices
        </span>
        <h2 className="text-4xl md:text-6xl font-serif font-black text-foreground mb-6">
          Client Experiences
        </h2>
        <p className="text-xl text-muted-foreground leading-relaxed font-medium">
          Commitment to patient satisfaction is at the core of our clinical mission. Here is what our community has to say.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={testimonial.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <Card className="h-full border-none shadow-xl shadow-muted/50 bg-background relative overflow-hidden rounded-[2.5rem] transition-all duration-500 hover:shadow-2xl">
              <div className="absolute top-10 right-10 opacity-[0.03]">
                <Quote size={120} className="text-primary fill-primary" />
              </div>
              <CardContent className="p-10 lg:p-12 relative z-10 flex flex-col h-full">
                <div className="flex gap-1 mb-8">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={18} 
                      className={i < testimonial.rating ? "fill-yellow-500 text-yellow-500" : "text-muted/20 fill-muted/20"} 
                    />
                  ))}
                </div>
                <p className="text-xl italic font-serif text-foreground/80 mb-10 leading-relaxed flex-grow">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center gap-4 pt-10 border-t border-muted/50">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-lg border-2 border-white">
                    <img src={testimonial.avatar} alt={testimonial.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-black text-lg">{testimonial.name}</h4>
                    <p className="text-xs text-primary font-black uppercase tracking-widest">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
      
      <div className="flex justify-center gap-4 mt-16">
        <button className="w-12 h-12 rounded-full border border-muted flex items-center justify-center hover:bg-primary hover:border-primary hover:text-white transition-all shadow-sm">
          <ArrowLeft size={20} />
        </button>
        <button className="w-12 h-12 rounded-full border border-muted flex items-center justify-center hover:bg-primary hover:border-primary hover:text-white transition-all shadow-sm">
          <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default Testimonials;