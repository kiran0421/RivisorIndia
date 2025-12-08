import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-background text-foreground flex items-center justify-center px-6 md:px-12">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          src="https://a.storyblok.com/f/133769/2400x2990/20d07e6f0c/pixelflakes-hero.jpg/m/2400x2990/filters:quality(80)"
          alt="Hero Background"
          className="h-full w-full object-cover"
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-20 max-w-7xl mx-auto w-full pt-20">
        <div className="flex flex-col gap-2 md:gap-4">
          <div className="overflow-hidden">
            <motion.h1 
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="text-[12vw] leading-[0.85] md:text-[8vw] font-bold tracking-tighter mix-blend-difference text-white uppercase"
            >
              Digital
            </motion.h1>
          </div>
          <div className="overflow-hidden">
            <motion.h1 
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
              className="text-[12vw] leading-[0.85] md:text-[8vw] font-bold tracking-tighter mix-blend-difference text-white uppercase ml-[10vw] md:ml-[15vw]"
            >
              Design
            </motion.h1>
          </div>
          <div className="overflow-hidden">
            <motion.h1 
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
              className="text-[12vw] leading-[0.85] md:text-[8vw] font-bold tracking-tighter mix-blend-difference text-white uppercase"
            >
              Experience
            </motion.h1>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-12 md:mt-24 max-w-md text-lg md:text-xl font-light text-white/80"
        >
          <p>
            We build immersive digital experiences for forward-thinking clients and friends.
          </p>
        </motion.div>
      </div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-6 md:left-12 z-20 text-white flex items-center gap-4"
      >
        <div className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center animate-bounce">
          <ArrowDown className="w-5 h-5" />
        </div>
        <span className="text-sm uppercase tracking-widest font-medium">Scroll to explore</span>
      </motion.div>
    </section>
  );
}
