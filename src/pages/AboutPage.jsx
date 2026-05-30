import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Check } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>About Us | VedaFit</title>
        <meta name="description" content="Learn about VedaFit's philosophy, our team, and our premium facility in Mumbai." />
      </Helmet>
      
      <Header />

      <section className="pt-40 pb-24 bg-card/30 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <h1 className="mb-6">The Genesis of <br/><span className="text-primary">VedaFit</span></h1>
              <p className="text-lg text-muted-foreground mb-6">
                Born in the bustling heart of Mumbai, VedaFit was created to solve a singular problem: the disconnect between intense physical training and long-term holistic wellness.
              </p>
              <p className="text-lg text-muted-foreground">
                Our founders recognized that the Indian fitness landscape was flooded with generic big-box gyms. We chose to build a sanctuary—a place where cutting-edge sports science honors traditional practices. Here, we don't just build muscle; we build character, resilience, and longevity.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
              <div className="aspect-square rounded-3xl overflow-hidden border border-white/10 relative">
                <img src="https://images.unsplash.com/photo-1574680096145-d05b474e2155" alt="Gym Interior" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-primary/20 mix-blend-overlay"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Our Core <span className="text-primary">Pillars</span></h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">The principles that dictate every class we program and every coach we hire.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Science-Backed", desc: "No fads. Every protocol is backed by peer-reviewed sports science and biomechanics." },
              { title: "Culturally Rooted", desc: "Honoring Indian wellness traditions by integrating breathwork, mobility, and mindfulness." },
              { title: "Uncompromising Quality", desc: "From our equipment selection to our hygiene standards, we settle for nothing less than excellence." }
            ].map((pillar, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }}
                className="bg-card border border-border p-8 rounded-2xl"
              >
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mb-6">
                  <Check className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{pillar.title}</h3>
                <p className="text-muted-foreground">{pillar.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;