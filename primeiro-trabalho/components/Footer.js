// =====================================================================
// RODAPÉ (aparece em todas as telas)
// Troque os "href" abaixo pelos links reais das redes sociais.
// =====================================================================
import { Instagram, MessageCircle, Send } from "lucide-react";

const REDES = [
  { nome: "WhatsApp", href: "https://wa.me/", Icone: MessageCircle },
  { nome: "Instagram", href: "https://instagram.com/", Icone: Instagram },
  { nome: "Telegram", href: "https://t.me/", Icone: Send },
];

export default function Footer() {
  return (
    <footer className="rodape">
      <div>
        <p className="rodape-nome">Primeiro Trabalho</p>
        <p className="rodape-sub">Instituto Metrópole Digital - IMD, UFRN</p>
      </div>

      <div className="rodape-redes">
        {REDES.map(({ nome, href, Icone }) => (
          <a key={nome} href={href} target="_blank" rel="noreferrer" aria-label={nome}>
            <Icone size={26} />
          </a>
        ))}
      </div>
    </footer>
  );
}
