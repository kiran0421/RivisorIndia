import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-6 transition-colors duration-300 flex justify-between items-center ${
          isScrolled ? "bg-background/80 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <Link href="/">
          <a className="text-2xl font-bold uppercase tracking-tighter text-white mix-blend-difference z-50 relative">
            Exo Ape
          </a>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm uppercase tracking-widest font-medium text-white mix-blend-difference">
          <a href="#work" className="hover:text-white/70 transition-colors">Work</a>
          <a href="#studio" className="hover:text-white/70 transition-colors">Studio</a>
          <a href="#news" className="hover:text-white/70 transition-colors">News</a>
          <a href="#contact" className="hover:text-white/70 transition-colors">Contact</a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-white z-50 mix-blend-difference"
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <motion.div 
        initial={{ opacity: 0, y: "-100%" }}
        animate={{ opacity: isMenuOpen ? 1 : 0, y: isMenuOpen ? "0%" : "-100%" }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 bg-background z-40 flex flex-col items-center justify-center"
      >
        <nav className="flex flex-col gap-8 text-center">
          {["Work", "Studio", "News", "Contact"].map((item) => (
            <a 
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setIsMenuOpen(false)}
              className="text-5xl font-display font-bold text-white uppercase tracking-tight hover:text-white/50 transition-colors"
            >
              {item}
            </a>
          ))}
        </nav>
      </motion.div>
    </>
  );
}
