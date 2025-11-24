import UIConfig from "@/components/UIConfig";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import About from "@/components/About";
import Footer from "@/components/Footer";
import Preloader from "@/components/Preloader";

export default function Home() {
  return (
    <main className="relative w-full">
      <Preloader />
      <UIConfig />
      <Hero />
      <div className="w-full py-24 px-12 border-t border-white/20">
        <p className="font-space text-xl md:text-3xl max-w-4xl leading-relaxed text-gray-400">
          [MANIFESTO] <br/>
          <span className="text-white">We reject the ordinary. We combine industrial precision with digital art to create surfaces that define spaces.</span>
        </p>
      </div>
      <Work />
      <About />
      <Footer />
    </main>
  );
}