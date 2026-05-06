import React from 'react';
import { Card, CardContent } from './ui/card';
import { Apple, Moon, Waves, Brain, Activity, Heart, ShieldPlus } from 'lucide-react';
import { motion } from 'framer-motion';

const tips = [
  {
    title: 'Hydration Strategy',
    text: 'Optimize cognitive function and metabolic rate by maintaining a 2-3 liter daily intake of filtered water.',
    icon: Waves,
    color: 'text-blue-600 bg-blue-50 border-blue-100'
  },
  {
    title: 'Nutritional Density',
    text: 'Prioritize phytonutrient-rich produce to support cellular repair and boost your immune system naturally.',
    icon: Apple,
    color: 'text-emerald-600 bg-emerald-50 border-emerald-100'
  },
  {
    title: 'Sleep Architecture',
    text: 'Standardize your circadian rhythm with 8 hours of uninterrupted rest for optimal neural restoration.',
    icon: Moon,
    color: 'text-indigo-600 bg-indigo-50 border-indigo-100'
  },
  {
    title: 'Cognitive Breaks',
    text: 'Implement 5-minute mindfulness sessions every 90 minutes to mitigate cortisol buildup and stress.',
    icon: Brain,
    color: 'text-purple-600 bg-purple-50 border-purple-100'
  },
  {
    title: 'Cardiac Resilience',
    text: 'Engage in 150 minutes of moderate aerobic activity weekly to strengthen your cardiovascular system.',
    icon: Activity,
    color: 'text-rose-600 bg-rose-50 border-rose-100'
  },
  {
    title: 'Preventative Screening',
    text: 'Early identification is vital. Schedule biennial health screenings to monitor your baseline biomarkers.',
    icon: ShieldPlus,
    color: 'text-amber-600 bg-amber-50 border-amber-100'
  }
];

const HealthTips = () => {
  return (
    <div className="container mx-auto px-4 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-20">
        <span className="inline-block px-4 py-1.5 mb-6 text-xs font-black tracking-widest text-primary bg-primary/10 rounded-full uppercase">
          Preventative Care
        </span>
        <h2 className="text-4xl md:text-6xl font-serif font-black text-foreground mb-6">
          Wellness Protocols
        </h2>
        <p className="text-xl text-muted-foreground leading-relaxed font-medium">
          Evidence-based strategies for maintaining peak physical and mental performance in your daily life.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {tips.map((tip, index) => (
          <motion.div
            key={tip.title}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            viewport={{ once: true }}
          >
            <Card className={`border-2 ${tip.color.split(' ').pop()} bg-background shadow-lg shadow-muted/20 rounded-[2rem] overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1`}>
              <CardContent className="p-10 flex flex-col items-center text-center">
                <div className={`w-16 h-16 rounded-[1.25rem] flex items-center justify-center mb-8 ${tip.color.split(' ').slice(0, 2).join(' ')}`}>
                  <tip.icon size={32} />
                </div>
                <h4 className="font-black text-2xl mb-4">{tip.title}</h4>
                <p className="text-base text-muted-foreground leading-relaxed font-medium">{tip.text}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default HealthTips;