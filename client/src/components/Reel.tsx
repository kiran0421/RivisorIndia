import { motion } from "framer-motion";
import { Play } from "lucide-react";

export default function Reel() {
  return (
    <section className="py-24 px-6 md:px-12 bg-background text-foreground overflow-hidden">
      <div className="max-w-7xl mx-auto mb-12 flex flex-col md:flex-row justify-between items-end gap-6">
        <motion.h2 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl font-bold tracking-tighter"
        >
          Work in Motion
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-lg md:text-xl text-muted-foreground max-w-sm text-right"
        >
          Our work is best experienced in motion. Don't forget to put on your headphones.
        </motion.p>
      </div>

      <motion.div 
        initial={{ scale: 0.95, opacity: 0.5 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="relative w-full aspect-video bg-neutral-900 overflow-hidden group cursor-pointer"
      >
         <motion.img 
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.8 }}
          src="https://a.storyblok.com/f/133769/2400x2990/dd4fa8bc81/stock-dutch-design-hero.jpg/m/2400x2990/filters:quality(80)"
          alt="Showreel Cover"
          className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500"
        />
        
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div 
            whileHover={{ scale: 1.1 }}
            className="w-24 h-24 md:w-32 md:h-32 rounded-full border border-white/30 backdrop-blur-sm flex items-center justify-center bg-white/10 group-hover:bg-white group-hover:text-black transition-all duration-300"
          >
            <Play size={40} className="ml-2" fill="currentColor" />
          </motion.div>
        </div>
        
        <div className="absolute bottom-6 left-6 md:bottom-12 md:left-12">
            <h3 className="text-2xl font-bold uppercase tracking-widest">Play Reel</h3>
        </div>
      </motion.div>
    </section>
  );
}
