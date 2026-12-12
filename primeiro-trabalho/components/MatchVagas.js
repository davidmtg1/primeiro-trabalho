"use client"; // usa estado e arrastar com o dedo/mouse

// =====================================================================
// MATCH DE VAGAS (estilo Tinder)
// - Arraste o cartão para a DIREITA (interesse) ou ESQUERDA (descarte)
// - Ou use os botões X e ✓ dos lados
// - As setas de baixo só navegam entre as vagas, sem decidir nada
// =====================================================================
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, X } from "lucide-react";
import { vagas } from "@/data/vagas";

// Quantos pixels arrastar para contar como decisão.
const DISTANCIA_PARA_DECIDIR = 110;

export default function MatchVagas() {
  const [indice, setIndice] = useState(0); // qual vaga está na tela
  const [decisoes, setDecisoes] = useState({}); // { idDaVaga: "interesse" | "descarte" }
  const [inicioArraste, setInicioArraste] = useState(null); // posição X onde começou o arraste
  const [deslocamento, setDeslocamento] = useState(0); // quanto o cartão já andou

  const vaga = vagas[indice]; // fica undefined quando as vagas acabam
  const totalInteresse = Object.values(decisoes).filter((d) => d === "interesse").length;

  // Marca a vaga atual e passa para a próxima.
  function decidir(tipo) {
    setDecisoes((antes) => ({ ...antes, [vaga.id]: tipo }));
    setIndice((i) => i + 1);
  }

  // ---- Eventos de arrastar (mouse e toque) ----
  function aoComecarArraste(e) {
    e.currentTarget.setPointerCapture(e.pointerId);
    setInicioArraste(e.clientX);
  }
  function aoArrastar(e) {
    if (inicioArraste !== null) setDeslocamento(e.clientX - inicioArraste);
  }
  function aoSoltar() {
    if (deslocamento > DISTANCIA_PARA_DECIDIR) decidir("interesse");
    else if (deslocamento < -DISTANCIA_PARA_DECIDIR) decidir("descarte");
    setInicioArraste(null);
    setDeslocamento(0);
  }

  // ---- Quando todas as vagas já foram vistas ----
  if (!vaga) {
    return (
      <div className="match-fim">
        <h2>Você viu todas as vagas!</h2>
        <p>
          Marcou interesse em {totalInteresse} de {vagas.length}.
        </p>
        <div className="match-fim-acoes">
          <button
            className="botao-amarelo"
            onClick={() => {
              setIndice(0);
              setDecisoes({});
            }}
          >
            Ver de novo
          </button>
          <Link className="botao-contorno" href="/mapa">
            Abrir mapa de vagas
          </Link>
        </div>
      </div>
    );
  }

  const decisaoAtual = decisoes[vaga.id]; // útil quando a pessoa volta com as setas

  return (
    <div className="match-palco">
      {/* Botão de descarte (lado esquerdo) */}
      <div className="match-lado match-lado-esq">
        <span>Descarte</span>
        <button className="match-botao" onClick={() => decidir("descarte")} aria-label="Descartar vaga">
          <X size={26} />
        </button>
      </div>

      {/* Cartão da vaga */}
      <article
        className="vaga-cartao"
        onPointerDown={aoComecarArraste}
        onPointerMove={aoArrastar}
        onPointerUp={aoSoltar}
        onPointerCancel={aoSoltar}
        style={{
          transform: `translateX(${deslocamento}px) rotate(${deslocamento / 25}deg)`,
          transition: inicioArraste === null ? "transform 0.2s" : "none",
        }}
      >
        <span className="vaga-etiqueta">Vaga de estágio</span>
        <h2 className="vaga-titulo">{vaga.titulo}</h2>
        <p className="vaga-empresa">
          {vaga.empresa} - {vaga.endereco}
        </p>

        {decisaoAtual && (
          <p className="vaga-decisao">
            {decisaoAtual === "interesse" ? "Você marcou interesse" : "Você descartou esta vaga"}
          </p>
        )}

        {/* Três "caixinhas" com os dados principais */}
        <div className="vaga-chips">
          <div className="chip">
            <span>Remuneração</span>
            <strong>{vaga.remuneracao}</strong>
          </div>
          <div className="chip">
            <span>Carga horária</span>
            <strong>{vaga.cargaHoraria}</strong>
          </div>
          <div className="chip">
            <span>Modalidade</span>
            <strong>{vaga.modalidade}</strong>
          </div>
        </div>

        <h3 className="vaga-rotulo">Requisitos</h3>
        <p className="vaga-texto">{vaga.requisitos}</p>
        <h3 className="vaga-rotulo">Sobre a vaga</h3>
        <p className="vaga-texto">{vaga.sobre}</p>
        <h3 className="vaga-rotulo">Benefícios/Auxílios</h3>
        <p className="vaga-texto">{vaga.beneficios}</p>

        {/* Setas para navegar sem decidir */}
        <div className="vaga-navegacao" onPointerDown={(e) => e.stopPropagation()}>
          <button
            className="seta-botao"
            onClick={() => setIndice((i) => Math.max(0, i - 1))}
            disabled={indice === 0}
            aria-label="Vaga anterior"
          >
            <ArrowLeft size={24} />
          </button>
          <span className="vaga-contador">
            {indice + 1} de {vagas.length}
          </span>
          <button className="seta-botao" onClick={() => setIndice((i) => i + 1)} aria-label="Próxima vaga">
            <ArrowRight size={24} />
          </button>
        </div>
      </article>

      {/* Botão de interesse (lado direito) */}
      <div className="match-lado match-lado-dir">
        <span>Interesse</span>
        <button className="match-botao" onClick={() => decidir("interesse")} aria-label="Marcar interesse">
          <Check size={26} />
        </button>
      </div>
    </div>
  );
}
