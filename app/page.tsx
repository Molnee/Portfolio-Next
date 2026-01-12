import Nav from "@/components/ui/Nav";
import Hero from "@/components/sections/Hero";
import Highlights from "@/components/sections/Highlights";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import ProcessStack from "@/components/sections/ProcessStack";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Page() {
  return (
    <>
      <a href="#main-content" className="skip-to-content">
        Hoppa till huvudinnehåll
      </a>
      <Nav />
      <main id="main-content" className="divide-y divide-bg1">
        <Hero />
        <Highlights />
        <FeaturedProjects />
        <ProcessStack />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
