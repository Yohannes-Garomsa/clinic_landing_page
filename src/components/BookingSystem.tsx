import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Calendar as CalendarIcon, Clock, User, Phone, Mail, Stethoscope, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

const BookingSystem = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    time: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.service) {
      toast.error('Please fill in all required fields');
      return;
    }
    toast.success('Request Received!', {
      description: `Thank you ${formData.name}. We'll contact you shortly.`,
    });
    setFormData({ name: '', email: '', phone: '', service: '', date: '', time: '' });
  };

  return (
    <div className="container mx-auto px-4 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-black tracking-widest text-primary bg-primary/10 rounded-full uppercase">
            Direct Access
          </span>
          <h2 className="text-4xl md:text-6xl font-serif font-black text-foreground mb-8 leading-tight">
            Seamless Appointment <span className="text-primary italic">Scheduling</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
            Prioritize your health with our intelligent booking system. Choose your specialty, select a time that fits your lifestyle, and receive instant confirmation.
          </p>
          
          <div className="space-y-6">
            {[
              { 
                icon: Clock, 
                title: "Extended Hours", 
                desc: "Mon-Fri: 7am - 9pm, Weekend: 9am - 5pm",
                color: "bg-blue-50 text-blue-600"
              },
              { 
                icon: ShieldCheck, 
                title: "Secure Data", 
                desc: "Your personal health information is encrypted and HIPAA compliant.",
                color: "bg-emerald-50 text-emerald-600"
              },
              { 
                icon: CheckCircle2, 
                title: "Instant Confirmation", 
                desc: "Receive SMS and email reminders for every appointment.",
                color: "bg-orange-50 text-orange-600"
              }
            ].map((item, idx) => (
              <div key={idx} className="flex gap-6 p-6 rounded-[2rem] bg-background shadow-xl shadow-muted/50 border border-muted/50 transition-transform hover:scale-[1.02]">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${item.color}`}>
                  <item.icon size={28} />
                </div>
                <div>
                  <h4 className="font-black text-lg">{item.title}</h4>
                  <p className="text-muted-foreground font-medium leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Card className="border-none shadow-[0_32px_64px_-15px_rgba(0,0,0,0.1)] rounded-[2.5rem] overflow-hidden">
            <CardHeader className="bg-primary text-primary-foreground p-10 lg:p-12 text-center">
              <CardTitle className="text-3xl font-black mb-2">Patient Intake Form</CardTitle>
              <CardDescription className="text-primary-foreground/90 font-bold uppercase tracking-widest text-xs">
                Secure & Fast Registration
              </CardDescription>
            </CardHeader>
            <CardContent className="p-10 lg:p-12">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                    <User size={14} className="text-primary" /> Full Legal Name
                  </label>
                  <Input 
                    className="h-14 rounded-xl border-2 focus-visible:ring-primary/20 transition-all font-semibold"
                    placeholder="Enter your full name" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                      <Mail size={14} className="text-primary" /> Email Address
                    </label>
                    <Input 
                      className="h-14 rounded-xl border-2 focus-visible:ring-primary/20 transition-all font-semibold"
                      type="email" 
                      placeholder="email@example.com" 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                      <Phone size={14} className="text-primary" /> Phone Number
                    </label>
                    <Input 
                      className="h-14 rounded-xl border-2 focus-visible:ring-primary/20 transition-all font-semibold"
                      placeholder="+1 (555) 000-0000" 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                    <Stethoscope size={14} className="text-primary" /> Required Service
                  </label>
                  <Select onValueChange={(val) => setFormData({...formData, service: val})}>
                    <SelectTrigger className="h-14 rounded-xl border-2 font-semibold">
                      <SelectValue placeholder="Choose a medical specialty" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general" className="font-semibold">General Medicine</SelectItem>
                      <SelectItem value="cardiology" className="font-semibold">Cardiology</SelectItem>
                      <SelectItem value="pediatrics" className="font-semibold">Pediatrics</SelectItem>
                      <SelectItem value="orthopedics" className="font-semibold">Orthopedics</SelectItem>
                      <SelectItem value="neurology" className="font-semibold">Neurology</SelectItem>
                      <SelectItem value="dermatology" className="font-semibold">Dermatology</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                      <CalendarIcon size={14} className="text-primary" /> Preferred Date
                    </label>
                    <Input 
                      className="h-14 rounded-xl border-2 focus-visible:ring-primary/20 transition-all font-semibold block"
                      type="date" 
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                      <Clock size={14} className="text-primary" /> Time Window
                    </label>
                    <Select onValueChange={(val) => setFormData({...formData, time: val})}>
                      <SelectTrigger className="h-14 rounded-xl border-2 font-semibold">
                        <SelectValue placeholder="Select time" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="morning" className="font-semibold">Morning (8am - 12pm)</SelectItem>
                        <SelectItem value="afternoon" className="font-semibold">Afternoon (12pm - 4pm)</SelectItem>
                        <SelectItem value="evening" className="font-semibold">Evening (4pm - 8pm)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button type="submit" className="w-full h-16 text-lg font-black mt-6 rounded-2xl shadow-2xl shadow-primary/30 transition-all hover:scale-[1.02] active:scale-[0.98]">
                  Confirm Consultation Request
                </Button>
                <p className="text-[10px] text-center text-muted-foreground font-bold uppercase tracking-tighter">
                  By submitting, you agree to our Terms of Service & Privacy Policy
                </p>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default BookingSystem;