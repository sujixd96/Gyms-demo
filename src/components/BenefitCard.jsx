import React from 'react';
import { motion } from 'framer-motion';

const BenefitCard = ({ icon: Icon, title, description, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-muted rounded-2xl p-8 hover:bg-card hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 border border-transparent hover:border-primary/20"
    >
      <div className="bg-gradient-to-br from-primary to-secondary w-14 h-14 rounded-xl flex items-center justify-center mb-5">
        <Icon className="w-7 h-7 text-white" />
      </div>
      
      <h4 className="text-xl font-bold mb-3">{title}</h4>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </motion.div>
  );
};

export default BenefitCard;