import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Quote, Star } from "lucide-react";
import { Link } from "react-router-dom"; // Ya fir jo bhi aapka router ho
import { Button } from "@/components/ui/button"; // Path check kar lena apne hisab se

export default function Testimonials() {
  const testimonials = [
    { 
      name: "Rajesh Kumar", 
      role: "Corporate Executive", 
      quote: "The stress of Mumbai corporate life was breaking me. VedaFit's mix of intense functional training and deep recovery protocols completely rewired my physical and mental resilience." 
    },
    { 
      name: "Priya Sharma", 
      role: "Entrepreneur", 
      quote: "I've tried premium gyms everywhere. The coaching standard here is on another level. They don't just count reps; they analyze your biomechanics and push you intelligently." 
    },
    { 
      name: "Vikram Desai", 
      role: "Amateur Athlete", 
      quote: "The community energy here is contagious. When you're surrounded by people pushing their limits, hitting that PR becomes inevitable. Best investment in myself." 
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // 3 seconds ke baad automatic change hone ka logic
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 3000);

    return () => clearInterval(timer);
  }, [testimonials.length]);

  const current = testimonials[currentIndex];

  return (
    <section className="py-24 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="mb-4">Built by <span className="text-primary">Results</span></h2>
            <p className="text-muted-foreground">Don't just take our word for it. Hear from athletes who have transformed their lives with VedaFit.</p>
          </div>
          <Link to="/about">
            <Button variant="ghost" className="hover:text-primary transition-colors">
              Read More Stories <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
{/* Single Review Slider Section */}
<div className="relative min-h-[350px] md:min-h-[280px] max-w-4xl mx-auto flex items-center justify-center">
  <AnimatePresence mode="wait">
    <motion.div
      key={currentIndex}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
      className="w-full bg-card/40 backdrop-blur-md border border-border/80 p-8 md:p-12 rounded-3xl relative flex flex-col justify-between"
    >
      {/* Quote icon yahan se remove kar diya hai */}
      
      <div>
        {/* Stars */}
        <div className="flex gap-1 mb-6">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star key={star} className="w-4 h-4 fill-secondary text-secondary" />
          ))}
        </div>

        {/* Quote */}
        <p className="text-xl md:text-2xl font-medium italic text-foreground leading-relaxed mb-8">
          "{current.quote}"
        </p>
      </div>

      {/* User Info */}
      <div className="flex items-center gap-4 border-t border-border/50 pt-6">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-bold font-outfit text-xl shadow-lg shadow-primary/20">
          {current.name.charAt(0)}
        </div>
        <div>
          <h4 className="font-bold text-base md:text-lg">{current.name}</h4>
          <p className="text-sm text-muted-foreground">{current.role}</p>
        </div>
      </div>
    </motion.div>
  </AnimatePresence>
</div>
        {/* Pagination Dots (Optional, premium look deta hai) */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentIndex ? "w-6 bg-primary" : "w-2 bg-border"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}