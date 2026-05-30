import React from 'react';
import { motion } from 'framer-motion';
import { Check, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const MembershipTierCard = ({ tier, priceMonthly, priceAnnual, isAnnual, features, isRecommended, delay = 0 }) => {
  const currentPrice = isAnnual ? priceAnnual : priceMonthly;
  const periodText = isAnnual ? "/year" : "/month";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className={`relative bg-card rounded-3xl p-8 flex flex-col h-full transition-all duration-300 ${
        isRecommended 
          ? 'border-2 border-primary glow-primary-lg scale-105 z-10' 
          : 'border border-border hover:border-primary/50'
      }`}
    >
      {isRecommended && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-accent text-primary-foreground text-xs font-bold uppercase tracking-widest py-1.5 px-4 rounded-full">
          Most Popular
        </div>
      )}

      <div className="text-center mb-8">
        <h3 className="text-2xl font-outfit font-bold text-muted-foreground mb-4">{tier}</h3>
        <div className="flex items-end justify-center gap-1 mb-2">
          <span className="text-5xl font-extrabold font-outfit text-foreground">₹{currentPrice.toLocaleString('en-IN')}</span>
          <span className="text-muted-foreground font-medium mb-1">{periodText}</span>
        </div>
        {isAnnual && (
          <p className="text-secondary text-sm font-medium">Save up to 16% annually</p>
        )}
      </div>

      <ul className="space-y-4 mb-10 flex-grow">
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-3">
            <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-0.5">
              <Check className="w-3 h-3 text-primary" />
            </div>
            <span className="text-sm">{feature}</span>
          </li>
        ))}
      </ul>

      <Link to="/contact" className="mt-auto w-full">
        <Button 
          className={`w-full py-6 font-bold tracking-wide uppercase rounded-xl transition-all duration-300 ${
            isRecommended 
              ? 'bg-primary text-primary-foreground hover:bg-white hover:text-background glow-primary' 
              : 'bg-muted text-foreground hover:bg-primary hover:text-primary-foreground'
          }`}
        >
          Select {tier}
        </Button>
      </Link>
    </motion.div>
  );
};

export default MembershipTierCard;