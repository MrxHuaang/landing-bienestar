import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Pause from "@/components/sections/Pause";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Contact from "@/components/sections/Contact";
import WhatsAppFloating from "@/components/ui/WhatsAppFloating";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Pause />
        <Services />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloating />
    </>
  );
}
