// =====================================================================
// MAPA ESTÁTICO (somente visual: não dá para mexer, arrastar nem dar zoom)
// É uma imagem de mapa real (public/mapa-natal.png) com os pinos e os
// ícones (lupa, centralizar, + e -) desenhados por cima.
//
// - Para trocar a imagem do mapa: coloque a nova imagem na pasta "public"
//   com o nome mapa-natal.png e ajuste o aspectRatio abaixo
//   (largura / altura da imagem em pixels).
// - Para mover um pino: edite mapaX / mapaY da vaga em data/vagas.js
//   (valores de 0 a 100, em % da imagem: X = da esquerda, Y = do topo).
// =====================================================================
import { LocateFixed, Minus, Plus, Search } from "lucide-react";
import { vagas } from "@/data/vagas";

// Pino vermelho, posicionado em % sobre a imagem.
function Pino({ x, y }) {
  return (
    <svg className="mapa-pino" style={{ left: `${x}%`, top: `${y}%` }} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#e11d2e"
        stroke="#fff"
        strokeWidth="1.2"
        d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7z"
      />
      <circle cx="12" cy="9" r="2.6" fill="#fff" />
    </svg>
  );
}

export default function MapaEstatico() {
  return (
    <div className="mapa-moldura">
      <div
        className="mapa-imagem"
        style={{ aspectRatio: "1067 / 547" }} // largura / altura da imagem do mapa
        role="img"
        aria-label="Mapa com a localização das vagas de estágio"
      >
        {/* Imagem do mapa (fundo) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="mapa-fundo" src="/mapa-natal.png" alt="" draggable="false" />

        {/* Um pino para cada vaga de data/vagas.js */}
        {vagas.map((vaga) => (
          <Pino key={vaga.id} x={vaga.mapaX} y={vaga.mapaY} />
        ))}

        {/* Lupa (canto superior esquerdo) - só ilustrativa */}
        <Search className="mapa-lupa" size={28} strokeWidth={2.5} aria-hidden="true" />

        {/* Botões (canto inferior direito) - só ilustrativos */}
        <div className="mapa-controles" aria-hidden="true">
          <span className="mapa-botao"><LocateFixed size={18} /></span>
          <span className="mapa-botao"><Plus size={18} strokeWidth={3} /></span>
          <span className="mapa-botao"><Minus size={18} strokeWidth={3} /></span>
        </div>
      </div>
    </div>
  );
}