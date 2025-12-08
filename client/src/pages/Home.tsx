import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import WorkGrid from "@/components/WorkGrid";
import Reel from "@/components/Reel";
import News from "@/components/News";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="bg-background min-h-screen selection:bg-white selection:text-black">
      <Navigation />
      <main>
        <Hero />
        <WorkGrid />
        <Reel />
        <News />
      </main>
      <Footer />
    </div>
  );
}
