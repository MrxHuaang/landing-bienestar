import Image from "next/image";
import { Socials } from "@/components/ui/Links";

export default function Hero() {
  return (
    <section className="hero">
      <div className="valley">
        <picture>
          <source media="(max-aspect-ratio: 3/4)" srcSet="/images/valle-vertical.webp" />
          <Image src="/images/valle.webp" alt="" fill fetchPriority="high" loading="eager" unoptimized />
        </picture>
      </div>
      <div className="opening">
        <p className="eyebrow">Acompañamiento psicológico</p>
        <h1>
          <span><span>Un espacio para</span></span>{" "}
          <span><em>volver a ti</em></span>
        </h1>
      </div>
      <div className="horizon">
        <a href="#about" className="meet">
          <Image src="/assets/profile-image.jpg" alt="" width={58} height={58} />
          <span>Angela Sophia<small>Psicóloga en Pereira y online</small></span>
        </a>
        <a href="#intro" className="down" aria-label="Explorar el acompañamiento">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
            <path d="M12 2v19m-8-8 8 8 8-8" />
          </svg>
        </a>
        <Socials />
      </div>
    </section>
  );
}
