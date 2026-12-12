import Logo from "@/components/ui/Logo";
import { Socials } from "@/components/ui/Links";
import { contact, social } from "@/lib/config";

export default function Footer() {
  return (
    <footer>
      <Logo />
      <div>{contact.location}<br /><a href={social.whatsapp}>{contact.phone}</a></div>
      <Socials />
      <small>© {new Date().getFullYear()} Ángela Sophia · Diseño y desarrollo por <a href="https://www.instagram.com/juan.ordonezz/">Juan Ordóñez</a></small>
    </footer>
  );
}
