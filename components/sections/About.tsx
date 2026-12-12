import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="about wrap">
      <div className="bio">
        <p className="eyebrow">Sobre mí</p>
        <h2>Soy <em>Ángela Sophia</em></h2>
        <p>Soy psicóloga en Pereira y acompaño a adolescentes y adultos. A veces llegas a consulta con una pregunta concreta. Otras, solo sabes que algo te pesa. En ambos casos, empiezo por escucharte.</p>
        <p>Trabajo con herramientas de la terapia cognitivo-conductual. Juntos exploramos cómo se conectan tus pensamientos, tus emociones y lo que haces en el día a día.</p>
        <details>
          <summary>Mi formación<span className="plus" aria-hidden /></summary>
          <ul>
            <li>Psicología en la Universidad Católica de Pereira.</li>
            <li>Formación continua en terapia cognitivo-conductual.</li>
            <li>Diplomado en consumo de sustancias psicoactivas y conducta suicida.</li>
          </ul>
        </details>
      </div>
      <div className="portrait">
        <Image src="/assets/profile-image.jpg" fill sizes="(max-width: 760px) 90vw, 42vw" alt="Ángela Sophia, psicóloga en Pereira" />
      </div>
    </section>
  );
}
