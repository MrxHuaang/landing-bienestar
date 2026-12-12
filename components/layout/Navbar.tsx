"use client";

import { useEffect, useRef, useState } from "react";
import Logo from "@/components/ui/Logo";
import { Arrow } from "@/components/ui/Links";
import { navLinks } from "@/lib/config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => header.current?.classList.toggle("solid", scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header ref={header} className={open ? "open" : ""}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
      onKeyDown={e => {
        if (e.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onClick={e => { if ((e.target as Element).closest("a")) setOpen(false); }}>
      <Logo />
      <a className="pill booking" href={buildWhatsAppUrl("consulta")} target="_blank" rel="noopener noreferrer">
        <span>Agendar<span className="long"> sesión</span></span><Arrow />
      </a>
      <button ref={toggle} className="menu" aria-label={open ? "Cerrar menú" : "Abrir menú"}
        aria-controls="navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span /><span />
      </button>
      <nav id="navigation" aria-label="Principal">
        {navLinks.map(link => <a href={link.href} key={link.href}>{link.name}</a>)}
      </nav>
    </header>
  );
}
