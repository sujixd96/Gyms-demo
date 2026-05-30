import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Quote, Target, Heart, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import Review from '@/pages/Review.jsx';
import { Button } from '@/components/ui/button'; 
import Hero from '@/pages/Hero.jsx'; 



const HomePage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Gym | Premium Fitness & Wellness </title>
        <meta name="description" content="Redefining fitness in India. Combining high-performance training with holistic wellness." />
      </Helmet>
      
      <Header />
        <Hero />

      {/* Narrative Section */}
      <section className="py-24 md:py-32 relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="mb-6">The Indian Fitness <span className="text-secondary">Evolution</span></h2>
              <p className="text-muted-foreground mb-6">
                We believe fitness is not a western import, but deeply rooted in our culture. At VedaFit, we've stripped away the generic gym experience to create something authentic.
              </p>
              <p className="text-muted-foreground mb-8">
                By integrating biomechanics, functional HIIT, and traditional Yoga, we build resilient bodies and disciplined minds. It's time to train with purpose.
              </p>
              <ul className="space-y-4 mb-10">
                {[
                  'State-of-the-art global equipment',
                  'Expert coaches rooted in sports science',
                  'Dedicated mindfulness & recovery zones'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-foreground font-medium">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                      <Target className="w-3 h-3 text-primary" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 relative">
                <img 
                  src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b" 
                  alt="Yoga and Mindfulness" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                <div className="absolute bottom-8 left-8 right-8 p-6 glass-panel rounded-2xl">
                  <p className="font-outfit font-bold text-xl mb-2">Holistic Integration</p>
                  <p className="text-sm text-muted-foreground">Master your physical strength while cultivating deep mental clarity.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Experience Bento Grid */}
      <section className="py-24 bg-card/50 border-y border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Beyond the <span className="text-primary">Ordinary</span></h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Discover an ecosystem designed meticulously for those who demand excellence in every rep.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
            <motion.div 
              className="md:col-span-2 rounded-3xl overflow-hidden relative group"
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
            >
              <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48" alt="Strength Training" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent p-8 flex flex-col justify-end">
                <Zap className="w-8 h-8 text-secondary mb-3" />
                <h3 className="text-2xl font-bold mb-2">Elite Conditioning</h3>
                <p className="text-muted-foreground">Olympic lifting platforms and customized functional rigs.</p>
              </div>
            </motion.div>

           

            <motion.div 
              className="bg-muted rounded-3xl p-8 flex flex-col justify-center border border-border"
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}
            >
              <h3 className="text-5xl font-outfit font-black text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent mb-2">50+</h3>
              <p className="text-lg font-bold mb-1">Weekly Classes</p>
              <p className="text-sm text-muted-foreground">From high-octane HIIT to restorative Vinyasa.</p>
            </motion.div>

            <motion.div 
              className="md:col-span-2 rounded-3xl overflow-hidden relative group"
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }}
            >
              <img src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b" alt="Community Training" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent p-8 flex flex-col justify-end">
                <h3 className="text-2xl font-bold mb-2">The Tribe</h3>
                <p className="text-muted-foreground">Train alongside Mumbai's most driven individuals.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
       
       <Review />

      <Footer />
    </div>
  );
};

export default HomePage;