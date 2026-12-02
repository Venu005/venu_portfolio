import SmoothScroll from "@/components/site/SmoothScroll";
import Nav from "@/components/site/Nav";
import Hero from "@/sections/Hero";
import Capabilities from "@/sections/Capabilities";
import About from "@/sections/About";
import Experience from "@/sections/Experience";
import HowIBuild from "@/sections/HowIBuild";
import Work from "@/sections/Work";
import Services from "@/sections/Services";
import Contact from "@/sections/Contact";
import Footer from "@/sections/Footer";

export default function Home() {
  return (
    <SmoothScroll>
      <Nav />
      <main>
        <Hero />
        <About />
        <Capabilities />
        <Experience />
        <HowIBuild />
        <Work />
        <Services />
        <Contact />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
