import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Contact from "@/components/sections/Contact";
import Journey from "@/components/Journey";

export default function Home() {
  return (
    <>
      <Navbar />
      <Journey>
        <Hero />
        <div className="paper">
          <section id="intro" className="intro">
            <span className="symbol" aria-hidden />
            <p>
              {"A veces cuesta poner en palabras lo que sientes.".split(" ").map(word => (
                <span key={word}>{word} </span>
              ))}
              <em>Podemos empezar por ahí.</em>
            </p>
          </section>
          <Services />
        </div>
        <About />
        <Contact />
      </Journey>
      <Footer />
    </>
  );
}
