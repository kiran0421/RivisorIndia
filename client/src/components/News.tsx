import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const newsItems = [
  {
    id: 1,
    title: "Awwwards Annual Nominee",
    date: "Dec 2024",
    image: "https://a.storyblok.com/f/133769/748x1278/5784aa7150/home-news-1.jpg/m/1200x2050/filters:quality(90)"
  },
  {
    id: 2,
    title: "Ottografie Site of the Year",
    date: "Nov 2024",
    image: "https://a.storyblok.com/f/133769/348x494/21becfd449/home-news-3.jpg/m/1200x1703/filters:quality(90)"
  },
  {
    id: 3,
    title: "FWA of the Month",
    date: "Oct 2024",
    image: "https://a.storyblok.com/f/133769/758x508/8a1ff60d00/home-news-4.jpg/m/1200x804/filters:quality(90)"
  }
];

export default function News() {
  return (
    <section id="news" className="py-24 px-6 md:px-12 bg-background text-foreground border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
            <div>
                <motion.h2 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-5xl md:text-8xl font-bold tracking-tighter leading-[0.9]"
                >
                  Spread<br/>the News
                </motion.h2>
            </div>
            <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
            >
                 <a href="#news" className="group flex items-center gap-2 text-lg border-b border-white/30 pb-1 hover:border-white transition-colors">
                    Browse all news
                    <ArrowUpRight className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                 </a>
            </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {newsItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer border-t border-white/10 pt-8 hover:border-white/50 transition-colors"
            >
              <div className="overflow-hidden mb-6 h-64 md:h-80">
                <motion.img
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.5 }}
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <div className="flex justify-between items-start">
                  <h3 className="text-2xl font-bold max-w-[70%] group-hover:underline decoration-1 underline-offset-4 decoration-white/30">{item.title}</h3>
                  <span className="text-sm text-muted-foreground font-mono">{item.date}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
