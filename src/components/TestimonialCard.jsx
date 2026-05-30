import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const TestimonialCard = ({ name, quote, image, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-card rounded-2xl p-8 shadow-lg shadow-primary/5 border border-border break-inside-avoid mb-6"
    >
      <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
        <Quote className="w-6 h-6 text-primary" />
      </div>
      
      <p className="text-card-foreground leading-relaxed mb-6 italic">
        {quote}
      </p>
      
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-lg">
          {name.charAt(0)}
        </div>
        <div>
          <p className="font-semibold text-card-foreground">{name}</p>
          <p className="text-sm text-muted-foreground">Member</p>
        </div>
      </div>
    </motion.div>
  );
};

export default TestimonialCard;