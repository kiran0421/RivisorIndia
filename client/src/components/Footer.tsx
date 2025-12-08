import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-background text-foreground px-6 md:px-12 py-24 border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12">
        <div className="flex flex-col gap-6 max-w-md">
          <h2 className="text-5xl font-display font-bold tracking-tighter">Let's Talk</h2>
          <p className="text-xl text-muted-foreground font-light">
            We are always open to discuss your new project. Do not hesitate to contact us.
          </p>
          <a href="mailto:hello@exoape.com" className="text-2xl underline decoration-1 underline-offset-8 hover:text-white/70 transition-colors">
            hello@exoape.com
          </a>
        </div>

        <div className="flex gap-12 md:gap-24">
          <div className="flex flex-col gap-4">
            <h3 className="text-sm uppercase tracking-widest text-muted-foreground mb-4">Socials</h3>
            {["Instagram", "Twitter", "LinkedIn", "Behance"].map((social) => (
              <a key={social} href="#" className="text-lg hover:text-white/70 transition-colors">
                {social}
              </a>
            ))}
          </div>
          
          <div className="flex flex-col gap-4">
            <h3 className="text-sm uppercase tracking-widest text-muted-foreground mb-4">Sitemap</h3>
            {["Work", "Studio", "News", "Contact"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-lg hover:text-white/70 transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
        <p>© 2025 Exo Ape. All rights reserved.</p>
        <p>Designed with Replit.</p>
      </div>
    </footer>
  );
}
