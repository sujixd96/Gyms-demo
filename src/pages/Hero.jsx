import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function Hero() {
  
  // Split Text Helper Function
  const splitText = (text) => {
    return text.split('').map((char, i) => {
      if (char === ' ') {
        return <span key={i} className="inline-block">&nbsp;</span>;
      }
      return (
        <motion.span
          key={i}
          variants={letterVariants}
          className="inline-block will-change-transform"
        >
          {char}
        </motion.span>
      );
    });
  };

  // Animation Variants for Parent
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.04,
        delayChildren: 0.2,
      },
    },
  };

  // Animation Variants for Individual Letters
  const letterVariants = {
    hidden: { 
      opacity: 0, 
      y: "100%", 
      rotateX: 40 
    },
    visible: { 
      opacity: 1, 
      y: 0,
      rotateX: 0,
      transition: { 
        duration: 0.5, 
        ease: [0.215, 0.610, 0.355, 1.000] 
      } 
    },
  };

  // Button aur Subtext ke liye delay animation
  const buttonVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { delay: 1.2, duration: 0.5, ease: "easeOut" } 
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-background">
      
      {/* Background Image Facility (Dual Image Support) */}
      <div className="absolute inset-0 ">
        
        {/* 1. Mobile Background Image: Sirf phone par dikhegi (hidden md:hidden se override ho jata hai) */}
        <img 
          src="/hero-phone.png" // Apni mobile wali image ko public folder me is naam se daal dena boss
          alt="Premium Gym Facility Mobile" 
          className="block md:hidden w-full h-full object-cover  mix-blend-luminosity will-change-transform"
        />

        {/* 2. Desktop Background Image: Sirf PC/Laptop screens par dikhegi */}
        <img 
          src="/hero.png" 
          alt="Premium Gym Facility Desktop" 
          className="hidden md:block w-full h-full object-cover opacity-60 mix-blend-luminosity will-change-transform"
        />

        {/* Gradients dono images ke upar perfect match honge */}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="max-w-4xl">
          
          {/* Main Parent Container */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Heading 1: FITNESS AND HEALTH. */}
            <h1 className="text-4xl sm:text-6xl md:text-[4vw] font-black tracking-tighter text-foreground leading-none mb-4 uppercase font-outfit select-none overflow-hidden block">
              {splitText("FITNESS AND HEALTH.")}
            </h1>
            
            {/* Heading 2: WITH DOUBLE POWER. */}
            <div className="text-2xl sm:text-4xl md:text-[2vw] font-black tracking-tight leading-none mb-8 uppercase select-none overflow-hidden block bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-500 bg-clip-text text-transparent drop-shadow-[0_10px_20px_rgba(245,158,11,0.15)]">
              {splitText("With Double Power.")}
            </div>

            {/* Subtext description */}
            <motion.p 
              variants={buttonVariants}
              className="text-base sm:text-lg md:text-xl text-muted-foreground/80 max-w-2xl font-normal mb-10 leading-relaxed"
            >
              Achieve Peak Performance, Deep Resilience & Lasting Results with Elite Coaching. Ready to build your legacy?
            </motion.p>

            {/* Actions: Book a Tour Button */}
            <motion.div 
              variants={buttonVariants}
              className="flex flex-col sm:flex-row gap-5"
            >
              <Link to="/book-tour" className="w-full sm:w-auto">
                <Button className="w-full sm:w-auto bg-white/[0.03] backdrop-blur-md text-foreground border border-white/20 px-10 py-7 text-lg font-bold tracking-wide uppercase rounded-xl shadow-[0_0_15px_rgba(255,255,255,0.03)] hover:bg-white hover:text-black hover:border-white hover:scale-105 hover:shadow-[0_0_25px_rgba(255,255,255,0.2)] transition-all duration-300">
                  Book a Tour
                </Button>
              </Link>
            </motion.div>

          </motion.div>
          
        </div>
      </div>
    </section>
  );
}