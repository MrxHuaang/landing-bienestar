import { Arrow } from "@/components/ui/Links";
import { WhatsAppIcon } from "@/components/ui/icons";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const questions = [
  ["¿Qué pasa en la primera sesión?", "Hablamos de lo que te trae a consulta, de lo que te gustaría cambiar y de cómo podemos trabajar juntos. Puedes hacer preguntas y decidir con calma si quieres continuar."],
  ["¿Y si no sé por dónde empezar?", "Puedes contarme cómo ha sido tu semana o qué te hizo pensar en pedir una cita. Te iré haciendo preguntas y tú decides qué compartir."],
  ["¿Lo que hablemos es confidencial?", "La consulta es un espacio privado. Al comenzar te explicaré cómo cuido tu información y cuáles son los límites de la confidencialidad."],
  ["¿Cómo agendo y cuánto cuesta?", "Escríbeme por WhatsApp y dime si prefieres una sesión presencial u online. Te compartiré los horarios y la tarifa antes de que confirmes tu cita."],
];

export default function Contact() {
  return (
    <>
      <section id="faq" className="faq wrap">
        <h2>Antes de <em>tu cita</em></h2>
        <div>
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}<span className="plus" aria-hidden /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
      <section id="contact" className="contact">
        <div className="closing">
          <p className="eyebrow">Primera sesión</p>
          <h2>¿Hablamos?</h2>
          <p>Agenda tu primera sesión de acompañamiento psicológico online a una tarifa especial.</p>
          <a className="pill" href={buildWhatsAppUrl("consulta")} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon width="19" /> Escríbeme por WhatsApp <Arrow />
          </a>
        </div>
      </section>
    </>
  );
}
