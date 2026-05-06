import React from 'react';
import { 
  Stethoscope, 
  Heart, 
  Baby, 
  Activity, 
  Brain, 
  Zap, 
  Droplets,
  Plus
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { motion } from 'framer-motion';

const services = [
  {
    title: 'General Medicine',
    description: 'Comprehensive care for patients of all ages, focusing on prevention and treatment of common illnesses.',
    icon: Stethoscope,
    color: 'text-blue-600 bg-blue-50',
    borderColor: 'border-blue-100'
  },
  {
    title: 'Cardiology',
    description: 'Advanced heart care focusing on diagnostics, prevention, and treatment of cardiovascular diseases.',
    icon: Heart,
    color: 'text-red-600 bg-red-50',
    borderColor: 'border-red-100'
  },
  {
    title: 'Pediatrics',
    description: 'Specialized healthcare for infants, children, and adolescents with a compassionate touch.',
    icon: Baby,
    color: 'text-emerald-600 bg-emerald-50',
    borderColor: 'border-emerald-100'
  },
  {
    title: 'Orthopedics',
    description: 'Expert care for bones, joints, and muscular system issues including sports injuries.',
    icon: Activity,
    color: 'text-orange-600 bg-orange-50',
    borderColor: 'border-orange-100'
  },
  {
    title: 'Neurology',
    description: 'Diagnosis and treatment of disorders affecting the brain, spinal cord, and nervous system.',
    icon: Brain,
    color: 'text-purple-600 bg-purple-50',
    borderColor: 'border-purple-100'
  },
  {
    title: 'Dermatology',
    description: 'Comprehensive skin, hair, and nail care for both medical and cosmetic concerns.',
    icon: Droplets,
    color: 'text-pink-600 bg-pink-50',
    borderColor: 'border-pink-100'
  },
];

const Services = () => {
  return (
    <div className="container mx-auto px-4 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-20">
        <span className="inline-block px-4 py-1.5 mb-6 text-xs font-black tracking-widest text-primary bg-primary/10 rounded-full uppercase">
          Excellence in Care
        </span>
        <h2 className="text-4xl md:text-6xl font-serif font-black text-foreground mb-6">
          Our Medical Expertise
        </h2>
        <p className="text-xl text-muted-foreground leading-relaxed">
          We combine cutting-edge technology with compassionate care to provide the best outcomes for our patients across all specialties.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <Card className={`h-full border-2 ${service.borderColor} hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500 group cursor-pointer rounded-3xl overflow-hidden bg-background`}>
              <CardHeader className="p-8">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 ${service.color}`}>
                  <service.icon size={32} />
                </div>
                <CardTitle className="text-2xl font-black mb-4 group-hover:text-primary transition-colors">{service.title}</CardTitle>
                <CardDescription className="text-base text-muted-foreground leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="px-8 pb-8">
                <div className="pt-6 border-t border-muted/50 flex items-center justify-between">
                  <span className="text-sm font-black uppercase tracking-widest text-primary group-hover:translate-x-1 transition-transform duration-300">
                    Discover More
                  </span>
                  <div className="w-10 h-10 rounded-full border border-muted group-hover:bg-primary group-hover:border-primary group-hover:text-primary-foreground flex items-center justify-center transition-all duration-300">
                    <Plus size={20} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Services;