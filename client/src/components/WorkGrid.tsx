import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  size: "large" | "medium";
}

const projects: Project[] = [
  {
    id: 1,
    title: "Ottografie",
    category: "Photographic Journey",
    image: "https://a.storyblok.com/f/133769/2400x2990/729680ed7f/ottografie-2025-hero.jpg/m/1300x1620/filters:quality(90)",
    size: "large"
  },
  {
    id: 2,
    title: "Amaterasu",
    category: "Health Innovation",
    image: "https://a.storyblok.com/f/133769/2409x3000/c155d3e27e/amaterasu-hero.jpg/m/1300x1619/filters:quality(90)",
    size: "medium"
  },
  {
    id: 3,
    title: "Columbia Pictures",
    category: "Century of Cinema",
    image: "https://a.storyblok.com/f/133769/2400x2990/540fb12941/columbia-pictures-thumbnail.jpg/m/1300x1620/filters:quality(90)",
    size: "medium"
  },
  {
    id: 4,
    title: "Cambium",
    category: "Sustainable Solutions",
    image: "https://a.storyblok.com/f/133769/2409x3000/cfd16e1a58/cambium-carbon-hero.jpg/m/1300x1619/filters:quality(90)",
    size: "large"
  },
  {
    id: 5,
    title: "Studio D",
    category: "Urban Architecture",
    image: "https://a.storyblok.com/f/133769/2400x2990/8f08135741/studio-d-hero.jpg/m/2400x2990/filters:quality(80)",
    size: "large"
  },
  {
    id: 6,
    title: "Aebele Interiors",
    category: "Interior Design",
    image: "https://a.storyblok.com/f/133769/2400x2990/3e8f8d08f7/aebele-interiors-hero.jpg/m/2400x2990/filters:quality(80)",
    size: "medium"
  }
];

export default function WorkGrid() {
  return (
    <section id="work" className="py-24 px-6 md:px-12 bg-background text-foreground">
      <div className="max-w-7xl mx-auto mb-20">
        <motion.h2 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl font-bold mb-6 tracking-tighter"
        >
          Selected Work
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-xl md:text-2xl text-muted-foreground max-w-2xl font-light"
        >
          Highlights of cases that we passionately built with forward-thinking clients and friends over the years.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index % 2 === 0 ? 0 : 0.2 }}
            className={`group cursor-pointer ${project.size === 'large' ? 'md:mt-0' : 'md:mt-32'}`}
          >
            <div className="relative overflow-hidden mb-6 aspect-[3/4]">
              <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity z-10 duration-500" />
              <motion.img
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                <div className="bg-white text-black p-4 rounded-full">
                  <ArrowUpRight size={24} />
                </div>
              </div>
            </div>
            
            <div className="flex flex-col gap-1">
              <h3 className="text-3xl md:text-4xl font-bold group-hover:underline decoration-1 underline-offset-8 decoration-white/30 transition-all">
                {project.title}
              </h3>
              <p className="text-lg text-muted-foreground">{project.category}</p>
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-32 text-center">
         <motion.button 
           whileHover={{ scale: 1.05 }}
           whileTap={{ scale: 0.95 }}
           className="px-8 py-4 border border-white/20 rounded-full text-lg uppercase tracking-widest hover:bg-white hover:text-black transition-colors"
         >
           Browse all work
         </motion.button>
      </div>
    </section>
  );
}
