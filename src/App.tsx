import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Doctors from './components/Doctors';
import BookingSystem from './components/BookingSystem';
import VirtualConsultation from './components/VirtualConsultation';
import HealthBlog from './components/HealthBlog';
import HealthTips from './components/HealthTips';
import Insurance from './components/Insurance';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import { Toaster } from './components/ui/sonner';

function App() {
  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/20 selection:text-primary">
      <Header />
      <main>
        <section id="hero">
          <Hero />
        </section>
        <section id="services" className="py-24 bg-muted/30">
          <Services />
        </section>
        <section id="doctors" className="py-24">
          <Doctors />
        </section>
        <section id="booking" className="py-24 bg-muted/30 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>
          <BookingSystem />
        </section>
        <section id="virtual" className="py-24">
          <VirtualConsultation />
        </section>
        <section id="blog" className="py-24 bg-muted/30">
          <HealthBlog />
        </section>
        <section id="tips" className="py-24">
          <HealthTips />
        </section>
        <section id="insurance" className="py-24 bg-muted/30">
          <Insurance />
        </section>
        <section id="testimonials" className="py-24">
          <Testimonials />
        </section>
      </main>
      <Footer />
      <Toaster position="top-center" expand={true} richColors />
    </div>
  );
}

export default App;