"use client";

import Image from "next/image";
import { useState } from "react";
import { WHATSAPP_COMMUNITY_URL } from "@/lib/config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Arrow } from "@/components/ui/Links";

const options = [
  {
    name: "Presencial", image: "presencial",
    text: "Nos encontramos en Pereira para hablar en privado de lo que estás viviendo. Si prefieres recibir acompañamiento en casa, podemos consultar la disponibilidad a domicilio.",
    action: "Consultar horarios", href: buildWhatsAppUrl("individual"),
  },
  {
    name: "Online", image: "online",
    text: "Nos conectamos por videollamada desde donde estés. Solo necesitas una conexión estable y un lugar donde puedas hablar con tranquilidad.",
    action: "Agendar videollamada", href: buildWhatsAppUrl("online"),
  },
  {
    name: "Talleres en grupo", image: "talleres",
    text: "En estos encuentros online practicamos herramientas para manejar el estrés y explorar cómo nos relacionamos con los demás. En la comunidad de WhatsApp comparto las próximas fechas.",
    action: "Unirme a la comunidad", href: WHATSAPP_COMMUNITY_URL,
  },
];

export default function Services() {
  const [active, setActive] = useState(0);
  return (
    <section id="services" className="services wrap">
      <div className="scenes" aria-hidden>
        {options.map(({ image }, i) => (
          <Image key={image} src={`/images/${image}.webp`} alt="" fill unoptimized
            className={active === i ? "selected" : ""} />
        ))}
      </div>
      <div>
        <p className="eyebrow">Servicios</p>
        <h2>¿Cómo quieres <em>empezar?</em></h2>
        {options.map(({ name, text, href, action }, i) => (
          <div className="option" key={name}>
            <h3>
              <button aria-expanded={active === i} aria-disabled={active === i}
                aria-controls={`option-${i}`} onClick={() => setActive(i)}>
                {name}<span className="plus" aria-hidden />
              </button>
            </h3>
            <div id={`option-${i}`} className="answer" inert={active !== i}>
              <div>
                <p>{text}</p>
                <a className="link" target="_blank" rel="noopener noreferrer" href={href}>{action} <Arrow /></a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
