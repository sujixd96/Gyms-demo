import React from 'react';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const PricingCard = ({ tier, price, features, isRecommended, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`relative bg-card rounded-2xl p-8 border transition-all duration-300 ${
        isRecommended
          ? 'scale-105 ring-2 ring-primary shadow-2xl shadow-primary/20 bg-primary/5'
          : 'shadow-lg shadow-primary/5 hover:shadow-xl hover:shadow-primary/10 border-border'
      }`}
    >
      {isRecommended && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <span className="bg-gradient-to-r from-primary to-secondary text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
            Recommended
          </span>
        </div>
      )}
      
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold mb-2 text-card-foreground">{tier}</h3>
        <div className="flex items-baseline justify-center gap-1">
          <span className="text-5xl font-bold text-primary">${price}</span>
          <span className="text-muted-foreground">/month</span>
        </div>
      </div>
      
      <ul className="space-y-4 mb-8">
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-3">
            <div className="bg-primary/10 rounded-full p-1 mt-0.5 flex-shrink-0">
              <Check className="w-4 h-4 text-primary" />
            </div>
            <span className="text-card-foreground">{feature}</span>
          </li>
        ))}
      </ul>
      
      <Button
        className={`w-full font-semibold transition-all duration-300 active:scale-95 ${
          isRecommended
            ? 'bg-primary text-primary-foreground hover:bg-primary/90'
            : 'bg-muted text-foreground hover:bg-muted/80'
        }`}
      >
        Choose plan
      </Button>
    </motion.div>
  );
};

export default PricingCard;