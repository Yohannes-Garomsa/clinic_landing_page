import React from 'react';
import { Card, CardContent, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { ArrowRight, Clock, User, Tag, Share2 } from 'lucide-react';
import { motion } from 'framer-motion';

const posts = [
  {
    title: 'Precision Cardiology: The Future of Heart Care',
    category: 'Clinical News',
    author: 'Dr. James Wilson',
    date: 'Dec 12, 2024',
    readTime: '6 min read',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/a65f069e-b60c-44c9-bc30-9ba5efcad82e/blog-cardiology-112db58b-1777668202664.webp',
    description: 'Explore how personalized medical treatments are revolutionizing cardiology and improving patient outcomes through genetic profiling.'
  },
  {
    title: 'Integrating AI in Modern Diagnostic Imaging',
    category: 'Technology',
    author: 'Dr. Elena Rodriguez',
    date: 'Dec 08, 2024',
    readTime: '8 min read',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/a65f069e-b60c-44c9-bc30-9ba5efcad82e/blog-technology-4c8f3bd7-1777668202559.webp',
    description: 'A deep dive into how artificial intelligence is enhancing the accuracy and speed of radiology departments worldwide.'
  },
  {
    title: 'The Holistic Approach to Pediatric Wellness',
    category: 'Family Health',
    author: 'Dr. Sarah Chen',
    date: 'Dec 05, 2024',
    readTime: '5 min read',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/a65f069e-b60c-44c9-bc30-9ba5efcad82e/blog-wellness-22f470e3-1777668201156.webp',
    description: 'Understanding the crucial link between nutrition, mental health, and physical development in early childhood stages.'
  }
];

const HealthBlog = () => {
  return (
    <div className="container mx-auto px-4 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div className="max-w-2xl">
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-black tracking-widest text-primary bg-primary/10 rounded-full uppercase">
            Medical Journal
          </span>
          <h2 className="text-4xl md:text-6xl font-serif font-black text-foreground mb-6">
            Clinical Insights
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Stay current with the latest medical research, healthcare trends, and professional advice from our specialist team.
          </p>
        </div>
        <Button variant="outline" className="hidden md:flex rounded-2xl h-14 px-8 border-2 font-bold group">
          View All Publications <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {posts.map((post, index) => (
          <motion.div
            key={post.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <Card className="h-full border-none shadow-xl hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] transition-all duration-500 group overflow-hidden bg-background rounded-[2.5rem]">
              <div className="aspect-[16/10] overflow-hidden relative">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-6 left-6">
                  <span className="px-4 py-1.5 bg-background/90 backdrop-blur-md text-[10px] font-black uppercase tracking-widest text-primary rounded-full shadow-lg">
                    {post.category}
                  </span>
                </div>
                <button className="absolute top-6 right-6 p-2.5 bg-background/90 backdrop-blur-md text-foreground rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-primary hover:text-white">
                  <Share2 size={16} />
                </button>
              </div>
              <CardHeader className="p-8 pb-4">
                <div className="flex items-center gap-4 text-[10px] font-black text-muted-foreground mb-4 uppercase tracking-[0.15em]">
                  <span className="flex items-center gap-1.5"><Clock size={12} className="text-primary" /> {post.readTime}</span>
                  <span className="w-1 h-1 rounded-full bg-muted"></span>
                  <span className="flex items-center gap-1.5">{post.date}</span>
                </div>
                <h4 className="text-2xl font-black mb-4 group-hover:text-primary transition-colors line-clamp-2 leading-tight">
                  {post.title}
                </h4>
                <p className="text-base text-muted-foreground line-clamp-3 mb-6 font-medium leading-relaxed">
                  {post.description}
                </p>
              </CardHeader>
              <CardContent className="p-8 pt-0 mt-auto">
                <div className="flex items-center justify-between pt-6 border-t border-muted/50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary border border-primary/10">
                      <User size={18} />
                    </div>
                    <div>
                      <span className="text-xs font-black text-foreground block uppercase tracking-tighter">{post.author}</span>
                      <span className="text-[10px] font-bold text-muted-foreground uppercase">Medical Specialist</span>
                    </div>
                  </div>
                  <button className="w-12 h-12 rounded-2xl border border-muted group-hover:bg-primary group-hover:border-primary group-hover:text-primary-foreground flex items-center justify-center transition-all duration-300">
                    <ArrowRight size={20} />
                  </button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-12 md:hidden">
        <Button variant="outline" className="w-full rounded-2xl h-14 border-2 font-bold">View All Articles</Button>
      </div>
    </div>
  );
};

export default HealthBlog;