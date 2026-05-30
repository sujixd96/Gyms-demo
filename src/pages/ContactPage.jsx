import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

const ContactPage = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success("Message sent successfully! Our team will reach out soon.");
      e.target.reset();
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Contact Us | VedaFit</title>
        <meta name="description" content="Get in touch with VedaFit Mumbai. We're here to answer your questions." />
      </Helmet>
      
      <Header />

      <section className="pt-40 pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
              className="mb-4"
            >
              Contact <span className="text-primary">Us</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
              className="text-xl text-muted-foreground max-w-2xl mx-auto"
            >
              Whether you have questions about memberships, programs, or corporate partnerships, we're here to help.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
              <div className="bg-card border border-border p-10 rounded-3xl h-full">
                {/* <h3 className="text-2xl font-bold mb-8">VedaFit Mumbai (HQ)</h3> */}
                
                <div className="space-y-8">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-bold text-lg mb-1">Location</p>
                      <p className="text-muted-foreground">Level 4, The Summit<br/>Bandra Kurla Complex<br/>Mumbai, Maharashtra 400051</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
                      <Phone className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <p className="font-bold text-lg mb-1">Phone</p>
                      <p className="text-muted-foreground">+91  5555666777</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                      <Mail className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <p className="font-bold text-lg mb-1">Email</p>
                      <p className="text-muted-foreground">hello@gym.in</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-lg mb-1">Hours of Operation</p>
                      <p className="text-muted-foreground">Mon-Fri: 6:00 AM - 10:00 PM<br/>Sat-Sun: 7:00 AM - 9:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.3 }}>
              <div className="bg-card/50 border border-border p-10 rounded-3xl">
                <h3 className="text-2xl font-bold mb-8">Send a Message</h3>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="firstName" className="text-muted-foreground">First Name</Label>
                      <Input id="firstName" placeholder="Rahul" required className="bg-background/50 border-border h-12" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName" className="text-muted-foreground">Last Name</Label>
                      <Input id="lastName" placeholder="Sharma" required className="bg-background/50 border-border h-12" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-muted-foreground">Email Address</Label>
                    <Input id="email" type="email" placeholder="rahul@example.com" required className="bg-background/50 border-border h-12" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-muted-foreground">Phone Number</Label>
                    <Input id="phone" type="tel" placeholder="+91 98765 43210" className="bg-background/50 border-border h-12" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-muted-foreground">How can we help?</Label>
                    <Textarea id="message" placeholder="I'm interested in corporate memberships..." required className="bg-background/50 border-border min-h-[120px]" />
                  </div>

                  <Button type="submit" disabled={isSubmitting} className="w-full h-14 text-lg font-bold uppercase tracking-wider bg-white text-background hover:bg-primary hover:text-primary-foreground transition-all duration-300">
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactPage;