import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Dumbbell, Activity, ShieldPlus, Flame, HeartHandshake, Apple } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ProgramCard from '@/components/ProgramCard.jsx';

const ProgramsPage = () => {
  const programs = [
    {
      title: "Strength & Power",
      description: "Build foundational strength, increase muscle mass, and improve raw power using proven barbell and free-weight protocols.",
      icon: Dumbbell,
      features: ["Olympic lifting techniques", "Progressive overload tracking", "Hypertrophy focus"]
    },
    {
      title: "Yoga & Wellness",
      description: "Ancient Indian practices meets modern mobility science. Cultivate flexibility, breath control, and profound mental clarity.",
      icon: HeartHandshake,
      features: ["Ashtanga & Vinyasa flows", "Breathwork (Pranayama)", "Guided meditation"]
    },
    {
      title: "Functional Fitness",
      description: "Train for the demands of real life. Multidirectional movements, kettlebells, and dynamic drills to forge an unbreakable body.",
      icon: Activity,
      features: ["Agility & balance drills", "Core stabilization", "Injury prevention"]
    },
    {
      title: "High-Octane HIIT",
      description: "Maximum caloric burn in minimum time. Fast-paced, heart-pumping intervals designed to push your cardiovascular limits.",
      icon: Flame,
      features: ["Heart-rate monitored", "Team-based motivation", "Endurance building"]
    },
    {
      title: "Personal Coaching",
      description: "Bespoke 1-on-1 training tailored to your exact biomechanics, goals, and lifestyle by our elite performance specialists.",
      icon: ShieldPlus,
      features: ["Custom programming", "Form correction", "Accountability & support"]
    },
    {
      title: "Nutrition & Fuel",
      description: "You cannot out-train a bad diet. Get customized macro-plans suited to Indian diets to fuel your performance and recovery.",
      icon: Apple,
      features: ["Metabolic assessments", "Culturally-adapted meal plans", "Supplement guidance"]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Programs | VedaFit</title>
        <meta name="description" content="Explore our premium fitness programs including Strength, Yoga, HIIT, and Nutrition Coaching." />
      </Helmet>
      
      <Header />

      <section className="pt-32 pb-24 border-b border-border bg-card/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center pt-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="mb-6"
          >
            Training <span className="text-secondary">Disciplines</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
          >
            Specialized modalities designed by experts. Whether your goal is raw power or deep inner peace, we have the framework to get you there.
          </motion.p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((prog, idx) => (
              <ProgramCard key={idx} {...prog} delay={idx * 0.1} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProgramsPage;