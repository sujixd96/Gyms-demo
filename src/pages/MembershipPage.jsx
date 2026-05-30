import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import MembershipTierCard from '@/components/MembershipTierCard.jsx';

const MembershipPage = () => {
  const [isAnnual, setIsAnnual] = useState(false);

  const tiers = [
    {
      tier: "Basic",
      priceMonthly: 2999,
      priceAnnual: 29999,
      features: [
        "Full gym floor access",
        "Locker room & showers",
        "1 group class per week",
        "Initial fitness assessment"
      ],
      isRecommended: false
    },
    {
      tier: "Premium",
      priceMonthly: 4999,
      priceAnnual: 49999,
      features: [
        "Full gym floor access",
        "Unlimited group classes",
        "Access to Yoga & Wellness studio",
        "1 PT session per month",
        "Towel service & premium locker"
      ],
      isRecommended: true
    },
    {
      tier: "Elite",
      priceMonthly: 7999,
      priceAnnual: 79999,
      features: [
        "All Premium benefits",
        "Unlimited Recovery Suite access",
        "4 PT sessions per month",
        "Customized nutrition planning",
        "Priority class booking",
        "Bring a guest (2x/month)"
      ],
      isRecommended: false
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Membership | VedaFit</title>
        <meta name="description" content="Premium membership tiers for your fitness journey." />
      </Helmet>
      
      <Header />

      <section className="pt-40 pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
              className="mb-6"
            >
              Invest in your <span className="text-primary">Potential</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
              className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12"
            >
              Transparent pricing, unparalleled value. Join a community committed to excellence.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-center justify-center gap-4"
            >
              <span className={`text-lg font-bold ${!isAnnual ? 'text-white' : 'text-muted-foreground'}`}>Monthly</span>
              <button 
                onClick={() => setIsAnnual(!isAnnual)}
                className="w-16 h-8 bg-card border border-border rounded-full relative transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                aria-label="Toggle annual billing"
              >
                <div className={`w-6 h-6 rounded-full bg-primary absolute top-1 transition-all duration-300 ${isAnnual ? 'left-9' : 'left-1'}`} />
              </button>
              <span className={`text-lg font-bold flex items-center gap-2 ${isAnnual ? 'text-white' : 'text-muted-foreground'}`}>
                Annually
                <span className="text-xs px-2 py-1 rounded bg-secondary/20 text-secondary uppercase tracking-wider">Save up to 16%</span>
              </span>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
            {tiers.map((tier, idx) => (
              <MembershipTierCard 
                key={idx} 
                {...tier} 
                isAnnual={isAnnual} 
                delay={0.3 + (idx * 0.1)} 
              />
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.6 }}
            className="text-center mt-12"
          >
            <p className="text-muted-foreground text-sm font-medium">
              * All prices are exclusive of 18% GST. Terms and conditions apply.
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MembershipPage;